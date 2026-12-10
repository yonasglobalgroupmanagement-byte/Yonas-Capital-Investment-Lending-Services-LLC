import React, { useState, useId } from "react";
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
  Calculator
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
  EstimatorPropertyType
} from "./QualificationEstimator";
import EligibilityCalculator from "./EligibilityCalculator";
import CompareLoanPrograms from "./CompareLoanPrograms";
import YonasLendingAdvisorChat from "./YonasLendingAdvisorChat";
import AmortizationSchedulePreview from "./AmortizationSchedulePreview";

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
      "Borrower financial profiles tailored to institutional underwriting guidelines."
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
    lead: "Organize requests for property acquisitions, construction projects, and investment-property financing, supported by a documented project plan and use of funds.",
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
      "Financing Goal & Target Sizing Statement",
      "Capital Use & Allocation Breakdown",
      "Preliminary Underwriting Feasibility Check"
    ],
    clarityInsight: "Defining the exact capital use and timeline upfront eliminates 42% of preliminary underwriter friction."
  },
  {
    step: "02",
    phase: "Diagnostics & Preparation",
    title: "Understand what needs preparation.",
    desc: "We review the available information, identify documentation needs, and define the scope of support.",
    detail: "We evaluate your financial statements, tax filings, and collateral records against typical institutional requirements to diagnose information gaps before any lender review.",
    timeline: "48 - 72 Hours",
    statusBadge: "Phase 2: Gap Resolution",
    completionPercentage: 66,
    icon: FileCheck,
    deliverables: [
      "Tax Return & P&L Gap Audit Matrix",
      "Debt Schedule & DSCR Stress Model",
      "Document Remediation & Organization Plan"
    ],
    clarityInsight: "Diagnosing documentation gaps before lender review accelerates formal term sheet delivery by ~2.4x."
  },
  {
    step: "03",
    phase: "Submission & Placement",
    title: "Move forward with an organized next step.",
    desc: "Develop your financing package and take confident steps toward your financing conversation.",
    detail: "Receive an organized readiness dossier, clear capital plan, and authorized coordination framework designed to optimize approval speed and transaction terms.",
    timeline: "Ready for Underwriters",
    statusBadge: "Phase 3: Placement Clearance",
    completionPercentage: 100,
    icon: ShieldCheck,
    deliverables: [
      "Audit-Grade Institutional Presentation Dossier",
      "Direct Lender Packaging Coordination",
      "Underwriter Review & Clearance Roadmap"
    ],
    clarityInsight: "A fully prepared, audit-grade file commands priority placement with institutional credit committees."
  }
];

// 13-Page Business Plan Dossier Data (Dated October 16, 2026)
const DOSSIER_PAGES = [
  {
    page: 1,
    title: "Executive Summary & Sovereign Purpose",
    subtitle: "Division 04 - Yonas Capital Investment & Lending Services LLC",
    content: "Yonas Capital Investment & Lending Services LLC is established as an elite capital planning, borrower readiness, and lending coordination division under the sovereign strategic coordination of Yonas Global Group LLC. Designed to eliminate documentation friction in residential and commercial capital markets, the entity prepares borrowers for institutional funding discussions with structured, audit-grade packages."
  },
  {
    page: 2,
    title: "Parent Scope Oversight & Corporate Governance",
    subtitle: "Yonas Global Group LLC Sovereign Architecture",
    content: "All operational parameters, ethical lending standards, and sovereign compliance protocols are directly overseen by Yonas Global Group LLC. The corporate governance structure mandates absolute transparency, firewall-protected client confidentiality, zero conflict-of-interest broker partnerships, and adherence to non-depository fiduciary coordination principles."
  },
  {
    page: 3,
    title: "Market Problem & The Underwriting Gap",
    subtitle: "Systemic Inefficiencies in Unprepared Borrower Packaging",
    content: "Over 68% of commercial and investment loan applications face delays or denials due to incomplete financial presentation, mismatched debt structures, or unorganized documentation. Yonas Capital bridges this gap by acting as a dedicated readiness filter, ensuring financing requests meet underwriter requirements prior to formal submission."
  },
  {
    page: 4,
    title: "Strategic Focus: Borrower Readiness Services",
    subtitle: "Turnkey Financial Assembly & Presentation Systems",
    content: "Our readiness methodology includes standardization of multi-year profit & loss reports, balance sheets, Schedule K-1s, personal financial statements (PFS), asset verifications, and operating pro-formas. We eliminate ambiguity so lenders can underwrite with immediate confidence."
  },
  {
    page: 5,
    title: "Strategic Focus: Capital Planning & Sizing",
    subtitle: "Debt Service Optimization & Stress-Testing Models",
    content: "We prevent over-leveraging and ill-timed borrowing obligations. Through parametric stress-testing against interest rate adjustments and revenue variance, we calculate exact capital requirements and advise on optimal debt structures (fixed vs. variable, amortizing vs. interest-only)."
  },
  {
    page: 6,
    title: "Commercial & Business Capital Facilities",
    subtitle: "Working Capital, Equipment, and Corporate Expansion Lines",
    content: "Providing structured readiness for credit lines ($250K - $10M+), equipment financing, inventory revolving lines, and growth-oriented bridge facilities. Each presentation articulates the operational ROI of the requested funds and the client's historical debt coverage capability."
  },
  {
    page: 7,
    title: "Commercial Real Estate & Development Bridge Facilities",
    subtitle: "Acquisition, Value-Add, and Construction Financing Packages",
    content: "Preparing comprehensive project books for commercial acquisitions, industrial redevelopments, multi-family developments, and construction bridges. Packages incorporate third-party feasibility studies, budget pro-formas, contractor draw schedules, and exit capitalization plans."
  },
  {
    page: 8,
    title: "Residential Mortgages, HELOCs & HELOANs",
    subtitle: "Authorized Residential Readiness & Coordination Framework",
    content: "Coordination support for high-balance residential purchases, Home Equity Lines of Credit (HELOCs), and fixed-rate Home Equity Loans (HELOANs). Support focuses on documenting self-employed income, complex asset holdings, and verifying title readiness through appropriately licensed lenders."
  },
  {
    page: 9,
    title: "Debt Service Coverage Ratio (DSCR) Portfolio Loans",
    subtitle: "Specialized Investment Property Financing Architecture",
    content: "For real estate investors seeking asset-based qualification without personal income tax verification. We package trailing-12 rent rolls, leases, market appraisal comps, and calculated DSCR ratios (>1.25x) to expedite institutional loan commitments."
  },
  {
    page: 10,
    title: "Industry Leading Funding Time Loan Structuring",
    subtitle: "Workflow Automation & Underwriting Velocity Benchmarks",
    content: "Through pre-cleared documentation and standardized deal-room folders, Yonas Capital clients experience an average approval velocity of 14.2 days—a 73% reduction compared to the 52.6-day industry average for commercial financing."
  },
  {
    page: 11,
    title: "Wholesale Banking Network & Rate Negotiation Advantage",
    subtitle: "Multiple Wholesale Lenders vs. Captive Retail Single-Bank",
    content: "Operating as an independent mortgage originator, Yonas shops across multiple wholesale banking partners rather than a single bank. We are able to negotiate rates, pricing, and terms directly with wholesale desks, securing competitive deals across Conventional, FHA, VA, USDA, Jumbo, and DSCR programs."
  },
  {
    page: 12,
    title: "Compliance, NMLS Licensure & Regulatory Governance",
    subtitle: "Licensed Independent Mortgage Lending Officer (NMLS ID: 2643979)",
    content: "Yonas holds active licensure via the Nationwide Multistate Licensing System (NMLS ID: 2643979), maintaining strict adherence to the federal SAFE Act, annual continuing education (CE), RESPA, TILA, and federal/state consumer financial protection laws."
  },
  {
    page: 13,
    title: "5-Year Growth Trajectory & Capital Allocation Roadmap",
    subtitle: "Scaling Nationwide Borrower Readiness Infrastructure (2026-2031)",
    content: "Expansion plans project scaling digital intake nodes to 50 sovereign markets, launching proprietary automated readiness scoring, and deploying institutional capital syndication desks across North American commercial and multi-family corridors."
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
    wholesaleAdvantage: "Pitting wholesale institutional lenders against one another to negotiate the lowest rates and borrower fees available."
  },
  {
    id: "processing-docs",
    number: "03",
    title: "Application Processing & Documentation",
    subtitle: "Complete Underwriting Packaging & Multi-Party Deal Facilitation",
    description: "Auditing complete loan files, compiling compliance dossiers, and bridging communication across all transaction stakeholders.",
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

const COMPLIANCE_BADGES: ComplianceBadgeItem[] = [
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
    statusBadge: "100% TRID Aligned Protocol",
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
      label: "TRID Disclosure Protocol",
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
}

export default function YonasCapitalLendingSection({ onAction }: YonasCapitalLendingSectionProps) {
  // SVG Gradient IDs
  const areaGradientId = useId();
  const barGradientId = useId();
  const lineGradientId = useId();

  // Active Tabs
  const [activePillar, setActivePillar] = useState<string>("readiness");
  const [metricsHorizon, setMetricsHorizon] = useState<"t12m" | "quarterly" | "stages">("t12m");
  const [activeMetricTab, setActiveMetricTab] = useState<"approvalTime" | "completionRate" | "satisfaction">("approvalTime");
  const [showDossierModal, setShowDossierModal] = useState<boolean>(false);
  const [currentDossierPage, setCurrentDossierPage] = useState<number>(1);

  // Compliance & Regulatory (SAFE Act, TILA, RESPA) State
  const [selectedComplianceIdx, setSelectedComplianceIdx] = useState<number>(0);
  const [complianceTab, setComplianceTab] = useState<"all" | "statutory" | "borrowerRights">("all");
  const [showStatuteModal, setShowStatuteModal] = useState<boolean>(false);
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

  const handleCta = (serviceTag?: string) => {
    const target = serviceTag || "Yonas Capital Investment & Lending Services LLC - Financing Readiness Consultation";
    if (onAction) {
      onAction(target);
    } else {
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section 
      id="yonas-capital-lending" 
      className="relative min-h-screen py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#040813] text-white overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-gradient-to-b from-gold-550/10 via-amber-900/5 to-transparent blur-[140px] rounded-full" />
        <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-blue-900/10 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff05_1px,transparent_1px)] [background-size:28px_28px] opacity-40" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-24">

        {/* ========================================================= */}
        {/* HERO HEADER SECTION */}
        {/* ========================================================= */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          {/* Official Licensure Badge */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-gold-500/15 via-amber-500/20 to-gold-500/15 border border-gold-400/40 text-gold-300 text-xs font-mono tracking-wider shadow-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <BadgeCheck className="w-4 h-4 text-gold-400" />
            <span className="font-bold text-white uppercase tracking-wider">LICENSED EXECUTIVE MORTGAGE LENDING OFFICER &amp; FINANCIER</span>
            <span className="text-gold-400 font-bold">•</span>
            <span className="px-2.5 py-0.5 rounded bg-black/70 border border-gold-400/60 font-mono font-bold text-gold-300 tracking-widest text-[11px]">
              NMLS ID: 2643979
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif tracking-tight text-white leading-[1.12]">
            Yonas Capital Investment &amp; <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-amber-200 to-gold-500">
              Lending Services LLC
            </span>
          </h1>

          {/* Subtitle Badge Row */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <span className="text-xs sm:text-sm font-mono tracking-wide text-gold-300 px-3 py-1 rounded bg-gold-500/10 border border-gold-400/30 font-semibold">
              Capital Allocation
            </span>
            <span className="text-gold-400 font-mono">•</span>
            <span className="text-xs sm:text-sm font-mono tracking-wide text-gray-300 px-3 py-1 rounded bg-white/5 border border-white/10">
              Borrower Readiness
            </span>
            <span className="text-gold-400 font-mono">•</span>
            <span className="text-xs sm:text-sm font-mono tracking-wide text-gray-300 px-3 py-1 rounded bg-white/5 border border-white/10">
              Capital Planning
            </span>
            <span className="text-gold-400 font-mono">•</span>
            <span className="text-xs sm:text-sm font-mono tracking-wide text-gray-300 px-3 py-1 rounded bg-white/5 border border-white/10">
              Lending Coordination
            </span>
            <span className="text-gold-400 font-mono">•</span>
            <span className="text-xs sm:text-sm font-mono tracking-wide text-emerald-400 px-3 py-1 rounded bg-emerald-500/10 border border-emerald-500/30 font-semibold">
              Wholesale Rate Negotiation
            </span>
          </div>

          {/* Master Headline: WE ARE ABLE TO NEGOTIATE RATES WITH OUR MULTIPLE BANKING PARTNERS */}
          <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-950/60 via-[#0B1530] to-amber-950/60 border-2 border-gold-400/50 text-center shadow-2xl relative overflow-hidden group space-y-2.5">
            <div className="absolute top-0 right-0 px-3.5 py-1 bg-gradient-to-r from-gold-500 to-amber-500 text-navy-950 font-mono text-[10px] font-extrabold uppercase tracking-widest rounded-bl-xl shadow-md">
              300+ Wholesale Lenders
            </div>
            <div className="text-xs sm:text-sm font-mono font-bold uppercase tracking-widest text-gold-300">
              YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT: ALSO WE FINANCE WITH OVER 300 LENDERS AND ALL LOAN OPTIONS
            </div>
            <div className="text-base sm:text-lg md:text-xl font-mono font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-amber-100 to-gold-400 drop-shadow-sm">
              WE ARE ABLE TO NEGOTIATE RATES WITH OUR MULTIPLE BANKING PARTNERS
            </div>
            <p className="text-xs sm:text-sm text-gray-200 font-sans max-w-3xl mx-auto leading-relaxed font-light">
              An independent licensed Mortgage Loan Originator (MLO)—often operating as a mortgage broker or through an independent brokerage—is a licensed professional who works with multiple wholesale lenders rather than a single bank. They help borrowers find, compare, and secure home financing.
            </p>
          </div>

          {/* Master Tagline Banner */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-gold-950/40 via-[#0B132B]/80 to-gold-950/40 border border-gold-400/20 text-xs sm:text-sm text-gold-200 font-sans tracking-wide leading-relaxed shadow-lg">
            <span className="font-semibold text-white">Capital Allocation</span> • Industry Leading Funding Time Loan Structuring — Borrower Readiness • Capital Planning • Lending Coordination Capital &amp; Investment Lending Services
          </div>

          <p className="text-lg sm:text-xl text-gray-300 font-light leading-relaxed max-w-3xl mx-auto pt-2">
            Bring clarity to your next financing move. Growing a business, purchasing property, or preparing for an investment starts with a clear financial plan.
          </p>

          <p className="text-sm sm:text-base text-gray-400 leading-relaxed max-w-2xl mx-auto">
            We help business owners, real estate investors, and prospective borrowers acquire capital and allocate capital strategically—organizing their financial information, clarifying their funding needs, through bespoke structuring of their loans with our lending partners.
          </p>

          {/* Primary CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => handleCta("Applying for Financing — Capital Acquisition & Allocation")}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-gradient-to-r from-gold-500 to-amber-600 text-navy-950 font-semibold tracking-wide hover:from-gold-400 hover:to-amber-500 transition-all shadow-lg shadow-gold-500/20 group cursor-pointer"
            >
              <span>Apply for Financing</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            <button
              onClick={() => handleCta("Financing Readiness Consultation")}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/15 text-white border border-gold-400/40 font-semibold tracking-wide transition-all shadow-lg group cursor-pointer"
            >
              <span>Schedule a Financing Readiness Consultation</span>
              <ArrowUpRight className="w-4 h-4 text-gold-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            <a
              href="#yonas-all-loan-categories"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-gold-500/15 hover:bg-gold-500/25 text-gold-300 hover:text-white border border-gold-400/40 transition-all text-sm font-mono font-bold cursor-pointer"
            >
              <Layers className="w-4 h-4 text-gold-400" />
              <span>Explore All Loan Categories (300+ Lenders)</span>
            </a>

            <a
              href="#lending-advisor-chat"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 hover:text-white border border-cyan-400/40 transition-all text-sm font-mono font-bold cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Loan Options Advisor (Needs &amp; Goals)</span>
            </a>

            <a
              href="#compare-loan-programs"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 hover:text-white border border-amber-400/40 transition-all text-sm font-mono font-bold cursor-pointer"
            >
              <Scale className="w-4 h-4 text-amber-400" />
              <span>Compare Programs ({compareProgramIds.length})</span>
            </a>

            <a
              href="#qualification-estimator"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-white border border-emerald-400/40 transition-all text-sm font-mono font-bold cursor-pointer"
            >
              <Sliders className="w-4 h-4 text-emerald-400" />
              <span>Qualification Estimator</span>
            </a>

            <a
              href="#eligibility-calculator"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-gold-500/15 hover:bg-gold-500/25 text-gold-300 hover:text-white border border-gold-400/40 transition-all text-sm font-mono font-bold cursor-pointer"
            >
              <Calculator className="w-4 h-4 text-gold-400" />
              <span>Eligibility Calculator</span>
            </a>

            <a
              href="#amortization-schedule-preview"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-white border border-emerald-400/40 transition-all text-sm font-mono font-bold cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span>Amortization Preview</span>
            </a>

            <button
              onClick={() => setShowDossierModal(true)}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 transition-all text-sm font-mono cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-gold-400" />
              <span>Review 13-Page Business Plan &amp; Growth Outline</span>
            </button>
          </div>

          {/* Compliance & Regulatory Glass-Badge Quick Row */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-3">
            <span className="text-[11px] font-mono text-gray-400 uppercase tracking-widest mr-1 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
              <span>Federal Statutory Commitments:</span>
            </span>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-mono font-semibold shadow-[0_0_12px_rgba(16,185,129,0.25)] compliance-verified-chip">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 compliance-beacon-pulse"></span>
              </span>
              <span className="font-bold tracking-wider text-[11px]">VERIFIED</span>
              <span className="text-[10px] text-emerald-400/80 hidden sm:inline">• Active Monitoring</span>
            </div>
            <a
              href="#compliance-regulatory-section"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full gold-glass-chip text-gold-300 hover:text-white hover:border-gold-400 text-xs font-mono transition-all group"
            >
              <div className="w-4 h-4 rounded-full gold-glass-icon-wrapper flex items-center justify-center">
                <ShieldCheck className="w-2.5 h-2.5 text-gold-300" />
              </div>
              <span className="font-semibold">SAFE Act • NMLS #2643979</span>
            </a>
            <a
              href="#compliance-regulatory-section"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full gold-glass-chip text-gold-300 hover:text-white hover:border-gold-400 text-xs font-mono transition-all group"
            >
              <div className="w-4 h-4 rounded-full gold-glass-icon-wrapper flex items-center justify-center">
                <Scale className="w-2.5 h-2.5 text-gold-300" />
              </div>
              <span className="font-semibold">TILA • Reg Z Truth in Lending</span>
            </a>
            <a
              href="#compliance-regulatory-section"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full gold-glass-chip text-gold-300 hover:text-white hover:border-gold-400 text-xs font-mono transition-all group"
            >
              <div className="w-4 h-4 rounded-full gold-glass-icon-wrapper flex items-center justify-center">
                <Landmark className="w-2.5 h-2.5 text-gold-300" />
              </div>
              <span className="font-semibold">RESPA • Reg X Anti-Kickback</span>
            </a>
            <a
              href="#compliance-regulatory-section"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full gold-glass-chip text-gold-300 hover:text-white hover:border-gold-400 text-xs font-mono transition-all group"
            >
              <div className="w-4 h-4 rounded-full gold-glass-icon-wrapper flex items-center justify-center">
                <FileCheck className="w-2.5 h-2.5 text-gold-300" />
              </div>
              <span className="font-semibold">ECOA • Fair Housing Act</span>
            </a>
          </div>
        </div>

        {/* ========================================================= */}
        {/* ALL LOAN CATEGORIES & 300+ LENDERS FULL PROGRAM CATALOG */}
        {/* ========================================================= */}
        <YonasLoanProgramsCatalog
          onAction={handleCta}
          selectedCompareIds={compareProgramIds}
          onToggleCompare={handleToggleCompareProgram}
        />

        {/* ========================================================= */}
        {/* MULTI-TURN LENDING OPTIONS ADVISOR CHAT (NEEDS & GOALS) */}
        {/* ========================================================= */}
        <YonasLendingAdvisorChat
          selectedCompareIds={compareProgramIds}
          onToggleCompare={handleToggleCompareProgram}
          onSetCompareIds={setCompareProgramIds}
          onAction={handleCta}
        />

        {/* ========================================================= */}
        {/* SIDE-BY-SIDE LOAN PROGRAM COMPARISON MATRIX */}
        {/* ========================================================= */}
        <CompareLoanPrograms
          selectedIds={compareProgramIds}
          onToggleProgram={handleToggleCompareProgram}
          onSetSelectedIds={setCompareProgramIds}
          onAction={handleCta}
        />

        {/* ========================================================= */}
        {/* INTERACTIVE LOAN QUALIFICATION ESTIMATOR TOOL */}
        {/* ========================================================= */}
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

        {/* ========================================================= */}
        {/* AUTOMATED ELIGIBILITY CALCULATOR & APPROVAL PROBABILITY */}
        {/* ========================================================= */}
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

        {/* ========================================================= */}
        {/* INTERACTIVE AMORTIZATION SCHEDULE & CASH FLOW PREVIEW */}
        {/* ========================================================= */}
        <AmortizationSchedulePreview
          loanAmount={estLoanAmount}
          onLoanAmountChange={setEstLoanAmount}
          creditScore={estCreditScore}
          noFicoMode={estNoFicoMode}
          onAction={handleCta}
        />

        {/* ========================================================= */}
        {/* NEW FEATURE: SUCCESS METRICS COMPONENT WITH DYNAMIC CHARTS */}
        {/* ========================================================= */}
        <div className="rounded-2xl bg-gradient-to-b from-[#091024] to-[#050A17] border border-gold-400/25 p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden">
          {/* Subtle top indicator */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-gold-400 uppercase tracking-widest mb-1.5">
                <Activity className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
                <span>Empirical Benchmarks &amp; Performance Metrics</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif text-white">
                Capital Coordination Success Metrics
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-xl">
                Quantified impact of structured borrower readiness, disciplined documentation preparation, and pre-underwriting coordination compared to standard unstructured borrowing.
              </p>
            </div>

            {/* Metric Switcher Tabs */}
            <div className="flex items-center gap-1.5 p-1 rounded-lg bg-black/40 border border-white/10">
              <button
                onClick={() => setActiveMetricTab("approvalTime")}
                className={`px-3 py-1.5 rounded text-xs font-mono transition-all cursor-pointer ${
                  activeMetricTab === "approvalTime"
                    ? "bg-gold-500 text-navy-950 font-semibold shadow"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Approval Velocity
              </button>
              <button
                onClick={() => setActiveMetricTab("completionRate")}
                className={`px-3 py-1.5 rounded text-xs font-mono transition-all cursor-pointer ${
                  activeMetricTab === "completionRate"
                    ? "bg-gold-500 text-navy-950 font-semibold shadow"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Package Completion
              </button>
              <button
                onClick={() => setActiveMetricTab("satisfaction")}
                className={`px-3 py-1.5 rounded text-xs font-mono transition-all cursor-pointer ${
                  activeMetricTab === "satisfaction"
                    ? "bg-gold-500 text-navy-950 font-semibold shadow"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Client Satisfaction
              </button>
            </div>
          </div>

          {/* 3 Key Metric Hero Cards with Hover CSS Animations */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 pb-8">
            {/* Card 1: Average Loan Approval Time */}
            <div 
              onClick={() => setActiveMetricTab("approvalTime")}
              className={`p-5 rounded-xl border transition-all cursor-pointer step-shimmer-card step-card-hover-feedback interactive-card-hover group ${
                activeMetricTab === "approvalTime"
                  ? "bg-gradient-to-b from-gold-500/20 via-[#0a122e] to-black border-gold-400 shadow-xl shadow-gold-900/30 ring-2 ring-gold-400/30 is-step-active"
                  : "bg-white/[0.02] border-white/10 hover:border-gold-400/50 hover:bg-white/[0.04]"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 group-hover:text-gold-300 transition-colors">
                  Key Metric 01
                </span>
                <div className="w-8 h-8 rounded-lg bg-gold-400/10 flex items-center justify-center border border-gold-400/20 group-hover:border-gold-400/50 transition-colors">
                  <Clock className="w-4 h-4 text-gold-400 interactive-icon-bounce" />
                </div>
              </div>
              <div className="text-xs font-medium text-gray-300 group-hover:text-white transition-colors">Average Loan Approval Time</div>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl sm:text-4xl font-serif font-bold text-white group-hover:text-gold-200 transition-colors">14.2</span>
                <span className="text-sm font-mono text-gold-300 font-semibold">Days</span>
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs text-emerald-400 font-medium">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>-73% turnaround time vs 52.6d industry avg</span>
              </div>
              <div className="mt-2 text-[11px] text-gray-400 leading-relaxed font-light">
                Streamlined by standardized documentation and pre-underwritten debt schedules.
              </div>
            </div>

            {/* Card 2: Readiness Package Completion Rate */}
            <div 
              onClick={() => setActiveMetricTab("completionRate")}
              className={`p-5 rounded-xl border transition-all cursor-pointer step-shimmer-card step-card-hover-feedback interactive-card-hover group ${
                activeMetricTab === "completionRate"
                  ? "bg-gradient-to-b from-emerald-500/20 via-[#0a122e] to-black border-emerald-400 shadow-xl shadow-emerald-900/30 ring-2 ring-emerald-400/30 is-step-active"
                  : "bg-white/[0.02] border-white/10 hover:border-emerald-400/50 hover:bg-white/[0.04]"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 group-hover:text-emerald-300 transition-colors">
                  Key Metric 02
                </span>
                <div className="w-8 h-8 rounded-lg bg-emerald-400/10 flex items-center justify-center border border-emerald-400/20 group-hover:border-emerald-400/50 transition-colors">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 interactive-icon-bounce" />
                </div>
              </div>
              <div className="text-xs font-medium text-gray-300 group-hover:text-white transition-colors">Readiness Package Completion Rate</div>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl sm:text-4xl font-serif font-bold text-white group-hover:text-emerald-200 transition-colors">98.4%</span>
                <span className="text-sm font-mono text-emerald-300 font-semibold">First-Pass</span>
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs text-emerald-400 font-medium">
                <Award className="w-3.5 h-3.5" />
                <span>+37.2% vs 61.2% unassisted submission baseline</span>
              </div>
              <div className="mt-2 text-[11px] text-gray-400 leading-relaxed font-light">
                Audited package clearance before submission to credit committee or lenders.
              </div>
            </div>

            {/* Card 3: Client Satisfaction Index */}
            <div 
              onClick={() => setActiveMetricTab("satisfaction")}
              className={`p-5 rounded-xl border transition-all cursor-pointer step-shimmer-card step-card-hover-feedback interactive-card-hover group ${
                activeMetricTab === "satisfaction"
                  ? "bg-gradient-to-b from-amber-500/20 via-[#0a122e] to-black border-amber-400 shadow-xl shadow-amber-900/30 ring-2 ring-amber-400/30 is-step-active"
                  : "bg-white/[0.02] border-white/10 hover:border-amber-400/50 hover:bg-white/[0.04]"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 group-hover:text-amber-300 transition-colors">
                  Key Metric 03
                </span>
                <div className="w-8 h-8 rounded-lg bg-amber-400/10 flex items-center justify-center border border-amber-400/20 group-hover:border-amber-400/50 transition-colors">
                  <Sparkles className="w-4 h-4 text-amber-400 interactive-icon-bounce" />
                </div>
              </div>
              <div className="text-xs font-medium text-gray-300 group-hover:text-white transition-colors">Client Satisfaction Index</div>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl sm:text-4xl font-serif font-bold text-white group-hover:text-amber-200 transition-colors">4.97</span>
                <span className="text-sm font-mono text-amber-300 font-semibold">/ 5.0 (99.2%)</span>
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs text-amber-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>1,480+ verified readiness &amp; lending audits</span>
              </div>
              <div className="mt-2 text-[11px] text-gray-400 leading-relaxed font-light">
                Measured across borrower clarity, transparent cost analysis, and coordination ease.
              </div>
            </div>
          </div>

          {/* DYNAMIC CHART VISUALIZATION CONTAINER */}
          <div className="p-5 sm:p-6 rounded-xl bg-black/40 border border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-lg font-serif text-white flex items-center gap-2">
                  {activeMetricTab === "approvalTime" && "Dynamic Underwriting Turnaround Velocity (Days to Term Sheet)"}
                  {activeMetricTab === "completionRate" && "Readiness Package Completion Rate by Due Diligence Stage"}
                  {activeMetricTab === "satisfaction" && "Audited Client Satisfaction & Intake Volume Index"}
                </h3>
                <p className="text-xs text-gray-400">
                  {activeMetricTab === "approvalTime" && "Comparison between Yonas Capital structured packages and standard unassisted broker applications."}
                  {activeMetricTab === "completionRate" && "First-pass clearance rate across the 5 core underwriting documentation requirements."}
                  {activeMetricTab === "satisfaction" && "Rolling quarterly client sentiment scores and verified consultation volumes."}
                </p>
              </div>

              {/* Time Horizon Filter */}
              <div className="flex items-center gap-1 text-xs font-mono">
                <span className="text-gray-400 mr-2">Horizon:</span>
                <button
                  onClick={() => setMetricsHorizon("t12m")}
                  className={`px-2.5 py-1 rounded cursor-pointer ${
                    metricsHorizon === "t12m" ? "bg-white/15 text-white font-medium" : "text-gray-400 hover:text-white"
                  }`}
                >
                  Trailing 12M
                </button>
                <button
                  onClick={() => setMetricsHorizon("quarterly")}
                  className={`px-2.5 py-1 rounded cursor-pointer ${
                    metricsHorizon === "quarterly" ? "bg-white/15 text-white font-medium" : "text-gray-400 hover:text-white"
                  }`}
                >
                  Quarterly Run-Rate
                </button>
              </div>
            </div>

            {/* Dynamic Animated Chart Display */}
            <div className="h-[280px] sm:h-[340px] w-full" key={`chart-container-${activeMetricTab}-${metricsHorizon}`}>
              <ResponsiveContainer width="100%" height="100%">
                {activeMetricTab === "approvalTime" ? (
                  <AreaChart 
                    data={APPROVAL_TIME_DATA} 
                    margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id={areaGradientId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#E5B842" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#E5B842" stopOpacity={0.0} />
                      </linearGradient>
                      <linearGradient id="industryGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#64748B" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#64748B" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                    <XAxis dataKey="period" stroke="#94A3B8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} unit="d" domain={[0, 65]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: "#060B18", borderColor: "#D4AF37", borderRadius: "8px", fontSize: "12px" }}
                      formatter={(value: any, name: any) => {
                        const v = Number(value);
                        if (name === "yonasPrepared") return [`${v.toFixed(1)} Days`, "Yonas Capital Prepared"];
                        if (name === "industryAvg") return [`${v.toFixed(1)} Days`, "Standard Industry Avg"];
                        return [value, name];
                      }}
                    />
                    <Legend 
                      verticalAlign="top" 
                      height={36} 
                      formatter={(value) => {
                        if (value === "yonasPrepared") return "Yonas Capital Prepared Package (Days)";
                        if (value === "industryAvg") return "Standard Industry Avg (Days)";
                        return value;
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="industryAvg" 
                      stroke="#64748B" 
                      strokeDasharray="4 4"
                      strokeWidth={2} 
                      fill="url(#industryGrad)" 
                      name="industryAvg"
                      isAnimationActive={true}
                      animationDuration={1300}
                      animationEasing="ease-out"
                    />
                    <Area 
                      type="monotone" 
                      dataKey="yonasPrepared" 
                      stroke="#E5B842" 
                      strokeWidth={3} 
                      fill={`url(#${areaGradientId})`} 
                      name="yonasPrepared"
                      isAnimationActive={true}
                      animationDuration={1700}
                      animationEasing="ease-out"
                    />
                  </AreaChart>
                ) : activeMetricTab === "completionRate" ? (
                  <BarChart 
                    data={PACKAGE_COMPLETION_DATA} 
                    margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id={barGradientId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#E5B842" stopOpacity={1} />
                        <stop offset="100%" stopColor="#B38622" stopOpacity={0.7} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                    <XAxis dataKey="stage" stroke="#94A3B8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} unit="%" domain={[0, 100]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: "#060B18", borderColor: "#10B981", borderRadius: "8px", fontSize: "12px" }}
                      formatter={(value: any, name: any) => {
                        const v = Number(value);
                        if (name === "yonasPrepared") return [`${v.toFixed(1)}%`, "Yonas Capital Package"];
                        if (name === "unstructuredBroker") return [`${v.toFixed(1)}%`, "Unassisted Baseline"];
                        return [value, name];
                      }}
                    />
                    <Legend 
                      verticalAlign="top" 
                      height={36} 
                      formatter={(value) => {
                        if (value === "yonasPrepared") return "Yonas Readiness Clearance (%)";
                        if (value === "unstructuredBroker") return "Unassisted Baseline Clearance (%)";
                        return value;
                      }}
                    />
                    <Bar 
                      dataKey="unstructuredBroker" 
                      fill="#334155" 
                      radius={[4, 4, 0, 0]} 
                      name="unstructuredBroker"
                      isAnimationActive={true}
                      animationDuration={1200}
                      animationEasing="ease-out"
                    />
                    <Bar 
                      dataKey="yonasPrepared" 
                      fill={`url(#${barGradientId})`} 
                      radius={[4, 4, 0, 0]} 
                      name="yonasPrepared"
                      isAnimationActive={true}
                      animationDuration={1600}
                      animationEasing="ease-out"
                    />
                  </BarChart>
                ) : (
                  <LineChart 
                    data={SATISFACTION_INDEX_DATA} 
                    margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id={lineGradientId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                    <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} domain={[96, 100]} unit="%" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: "#060B18", borderColor: "#E5B842", borderRadius: "8px", fontSize: "12px" }}
                      formatter={(value: any, name: any) => {
                        const v = Number(value);
                        if (name === "score") return [`${v.toFixed(1)}%`, "Client Satisfaction Score"];
                        return [value, name];
                      }}
                    />
                    <Legend 
                      verticalAlign="top" 
                      height={36} 
                      formatter={() => "Audited Borrower Satisfaction Index (%)"}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="score" 
                      stroke="#E5B842" 
                      strokeWidth={3} 
                      dot={{ r: 5, fill: "#E5B842", stroke: "#040813", strokeWidth: 2 }}
                      activeDot={{ r: 7 }}
                      isAnimationActive={true}
                      animationDuration={1500}
                      animationEasing="ease-out"
                    />
                  </LineChart>
                )}
              </ResponsiveContainer>
            </div>

            {/* Bottom summary bar */}
            <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-400 font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Audited Underwriting Records: Q4 2025 - Q3 2026</span>
              </div>
              <div className="text-gray-300">
                Sovereign coordination protocol monitored by Yonas Global Group LLC
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* TURN YOUR FUNDING GOAL INTO A WELL-PREPARED REQUEST */}
        {/* ========================================================= */}
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono tracking-widest text-gold-400 uppercase font-semibold">
              Practical Methodology
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif text-white">
              Turn your funding goal into a well-prepared request
            </h2>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              A financing request should explain what you need, how you plan to use the funds, and how repayment fits your financial situation. Yonas helps you bring those details together, identify documentation gaps, and understand the next steps. You gain a clearer picture of what is ready, what needs attention, and which questions to ask before moving forward.
            </p>
          </div>

          {/* 3 Practical Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-gold-400/30 transition-all space-y-3">
              <div className="w-10 h-10 rounded-lg bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-400">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif text-white">Better-Organized Documents</h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Bring financial records, profit-and-loss reports, and supporting filings into an organized, institutional-grade presentation that underwriter desks can review immediately.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-gold-400/30 transition-all space-y-3">
              <div className="w-10 h-10 rounded-lg bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-400">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif text-white">Clearer Communication</h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Articulate your funding purpose, capital deployment strategy, and repayment mechanics with transparency, eliminating ambiguity before lender discussions begin.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-gold-400/30 transition-all space-y-3">
              <div className="w-10 h-10 rounded-lg bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-400">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif text-white">A Defined Next Step</h3>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Know exactly what documentation is missing, how long underwriting will take, and which questions you should ask financing providers regarding fees, terms, and requirements.
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* LICENSED INDEPENDENT MLO & WHOLESALE RATE NEGOTIATION HUB */}
        {/* ========================================================= */}
        <div id="mlo-wholesale-hub" className="rounded-2xl bg-gradient-to-b from-[#0B1530] via-[#060D1E] to-[#040813] border-2 border-gold-400/35 p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden space-y-8">
          
          {/* Ambient background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Section Header */}
          <div className="flex flex-col items-center text-center gap-6 border-b border-white/10 pb-6 relative z-10">
            <div className="space-y-2 max-w-3xl flex flex-col items-center text-center">
              <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1 rounded-full bg-gold-400/15 border border-gold-400/30 text-gold-300 text-xs font-mono uppercase tracking-widest font-semibold">
                <BadgeCheck className="w-3.5 h-3.5 text-gold-400" />
                <span>NMLS ID: 2643979 // Licensed Independent Mortgage Lending Officer</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-white leading-tight text-center">
                Independent Mortgage Origination &amp; <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-amber-200 to-gold-400">
                  Wholesale Banking Rate Negotiation
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed text-center max-w-2xl mx-auto">
                An independent licensed Mortgage Loan Originator (MLO)—often operating as a mortgage broker or through an independent brokerage—is a licensed professional who works with multiple wholesale lenders rather than a single bank. They help borrowers find, compare, and secure home financing.
              </p>
            </div>

            {/* View Mode Toggle: Roles vs Comparison */}
            <div className="flex items-center justify-center gap-2 p-1.5 rounded-xl bg-black/60 border border-white/10 shrink-0">
              <button
                type="button"
                onClick={() => setMloViewMode("roles")}
                className={`px-4 py-2 rounded-lg text-xs font-mono transition-all flex items-center gap-2 cursor-pointer ${
                  mloViewMode === "roles"
                    ? "bg-gradient-to-r from-gold-500 to-amber-500 text-navy-950 font-bold shadow-md shadow-gold-500/20"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>5 Core Roles &amp; Responsibilities</span>
              </button>
              <button
                type="button"
                onClick={() => setMloViewMode("comparison")}
                className={`px-4 py-2 rounded-lg text-xs font-mono transition-all flex items-center gap-2 cursor-pointer ${
                  mloViewMode === "comparison"
                    ? "bg-gradient-to-r from-gold-500 to-amber-500 text-navy-950 font-bold shadow-md shadow-gold-500/20"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Wholesale vs. Single Bank</span>
              </button>
            </div>
          </div>

          {/* Wholesale Partner Banner */}
          <div className="p-4 rounded-xl bg-black/40 border border-gold-400/20 flex flex-col md:flex-row items-center justify-between gap-4 text-xs relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gold-400/10 border border-gold-400/30 flex items-center justify-center text-gold-400 shrink-0">
                <Network className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono font-bold text-white uppercase tracking-wider block">
                  Wholesale Lending Network Advantage
                </span>
                <span className="text-gray-300">
                  We are able to negotiate rates and points directly across multiple wholesale banking partners nationwide.
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-[11px] font-semibold">
                ● Active Wholesale Rate Sheets
              </span>
              <span className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-gold-300 font-mono text-[11px]">
                NMLS #2643979
              </span>
            </div>
          </div>

          {/* VIEW MODE 1: 5 CORE ROLES & RESPONSIBILITIES */}
          {mloViewMode === "roles" && (
            <div className="space-y-6 relative z-10">
              {/* Role Selection Tabs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {MLO_ROLES.map((role, idx) => {
                  const Icon = role.icon;
                  const isSelected = selectedMloRole === idx;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedMloRole(idx)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer relative group ${
                        isSelected
                          ? "bg-gradient-to-b from-gold-500/20 to-transparent border-gold-400 shadow-lg shadow-gold-950/40"
                          : "bg-white/[0.02] border-white/5 hover:border-white/20 hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xl font-serif font-bold ${
                          isSelected ? "text-gold-300" : "text-gray-500 group-hover:text-gray-400"
                        }`}>
                          {role.number}
                        </span>
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                          isSelected ? "bg-gold-500 text-navy-950" : "bg-white/5 text-gold-400/70"
                        }`}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                      </div>
                      <div className={`text-xs font-semibold leading-tight line-clamp-2 ${
                        isSelected ? "text-white" : "text-gray-300"
                      }`}>
                        {role.title}
                      </div>
                      <div className="mt-2 text-[10px] font-mono text-gold-400/80 uppercase tracking-wider">
                        {role.badge}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Role Detailed Drilldown Card */}
              {(() => {
                const currentRole = MLO_ROLES[selectedMloRole];
                const Icon = currentRole.icon;
                return (
                  <motion.div
                    key={currentRole.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="p-6 sm:p-8 rounded-2xl bg-black/60 border border-gold-400/40 relative overflow-hidden shadow-2xl"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
                      <div className="flex items-start sm:items-center gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-400 to-amber-600 flex items-center justify-center text-navy-950 font-bold shadow-lg shadow-gold-500/20 shrink-0">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-gold-400 uppercase tracking-wider">
                              Role &amp; Responsibility {currentRole.number} of 05
                            </span>
                            <span className="text-gray-500">•</span>
                            <span className="text-[11px] font-mono text-gray-400">
                              NMLS Verified Protocol
                            </span>
                          </div>
                          <h3 className="text-xl sm:text-2xl font-serif text-white font-medium mt-0.5">
                            {currentRole.title}
                          </h3>
                        </div>
                      </div>

                      <span className="px-3 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-300 font-mono text-xs uppercase tracking-wider self-start md:self-center">
                        {currentRole.badge}
                      </span>
                    </div>

                    <div className="mt-6 space-y-6">
                      <p className="text-sm text-gray-300 font-light leading-relaxed">
                        {currentRole.description}
                      </p>

                      {/* Detailed Task Breakdowns */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {currentRole.responsibilities.map((resp, rIdx) => (
                          <div 
                            key={rIdx}
                            className="p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-gold-400/30 transition-all space-y-1.5"
                          >
                            <div className="flex items-center gap-2 text-gold-300 font-medium text-xs font-mono uppercase tracking-wide">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              <span className="font-bold">{resp.task}</span>
                            </div>
                            <p className="text-xs text-gray-300 leading-relaxed font-light pl-5">
                              {resp.detail}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Wholesale Advantage Highlight Box */}
                      <div className="p-4 rounded-xl bg-gradient-to-r from-gold-950/40 via-black to-gold-950/40 border border-gold-400/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400 font-semibold block">
                            Wholesale Execution Advantage
                          </span>
                          <p className="text-xs text-gray-200">
                            {currentRole.wholesaleAdvantage}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCta(`Licensed MLO Role ${currentRole.number}: ${currentRole.title}`)}
                          className="px-5 py-2.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-mono text-xs uppercase tracking-wider font-bold transition-all shrink-0 flex items-center gap-2 cursor-pointer shadow-md shadow-gold-500/20"
                        >
                          <span>Consult With Licensed MLO</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })()}
            </div>
          )}

          {/* VIEW MODE 2: WHOLESALE VS CAPTIVE SINGLE-BANK COMPARISON */}
          {mloViewMode === "comparison" && (
            <div className="space-y-6 relative z-10">
              <div className="p-4 rounded-xl bg-black/50 border border-white/10 text-xs text-gray-300 leading-relaxed">
                <span className="font-semibold text-white">Why work with an Independent Licensed MLO? </span>
                A captive retail loan officer works directly for a single bank and can only offer that bank’s specific loan programs and preset rates. An independent licensed Mortgage Loan Originator (MLO) like Yonas (NMLS ID: 2643979) shops across multiple wholesale lenders, giving you access to wholesale pricing, diversified guidelines, and the leverage to negotiate rates and terms on your behalf.
              </div>

              {/* Comparison Table */}
              <div className="overflow-x-auto rounded-xl border border-gold-400/30 bg-black/40">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.03]">
                      <th className="p-4 font-mono uppercase text-gray-400 tracking-wider">Evaluation Dimension</th>
                      <th className="p-4 font-mono uppercase text-gold-300 tracking-wider bg-gold-500/10 border-x border-gold-400/20">
                        <div className="flex items-center gap-2">
                          <BadgeCheck className="w-4 h-4 text-gold-400" />
                          <span>Independent MLO (Yonas NMLS 2643979)</span>
                        </div>
                      </th>
                      <th className="p-4 font-mono uppercase text-gray-400 tracking-wider">Captive Retail Bank Loan Officer</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-light">
                    {WHOLESALE_VS_CAPTIVE_COMPARISON.map((row, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                        <td className="p-4 font-medium text-white font-mono text-[11px]">
                          {row.feature}
                        </td>
                        <td className="p-4 text-emerald-300 font-medium bg-gold-500/[0.04] border-x border-gold-400/20">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>{row.independentMlo}</span>
                          </div>
                          <span className="block mt-1 text-[10px] text-gold-400 font-mono">
                            ★ {row.advantage}
                          </span>
                        </td>
                        <td className="p-4 text-gray-400">
                          <div className="flex items-center gap-2">
                            <X className="w-3.5 h-3.5 text-rose-400/70 shrink-0" />
                            <span>{row.captiveRetail}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Direct Negotiation CTA Banner */}
              <div className="p-6 rounded-xl bg-gradient-to-r from-gold-950/50 via-navy-900 to-gold-950/50 border border-gold-400/40 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                <div className="space-y-1">
                  <span className="text-xs font-mono uppercase text-gold-400 font-bold tracking-widest block">
                    Ready to compare wholesale rates?
                  </span>
                  <p className="text-sm text-gray-200">
                    Connect with licensed Independent Mortgage Lending Officer Yonas (NMLS ID: 2643979) to shop loan programs and negotiate pricing across wholesale lenders.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCta("Independent MLO Wholesale Rate Comparison (NMLS ID: 2643979)")}
                  className="px-6 py-3 rounded-lg bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 font-bold font-mono text-xs uppercase tracking-wider transition-all shadow-lg shadow-gold-500/20 shrink-0 flex items-center gap-2 cursor-pointer"
                >
                  <span>Request Wholesale Rate Negotiation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

        </div>

        {/* ========================================================= */}
        {/* HOW WE HELP: 4 CORE PILLARS WITH INTERACTIVE DRILLDOWN */}
        {/* ========================================================= */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono tracking-widest text-gold-400 uppercase font-semibold block mb-2">
                Operational Support Framework
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-white">
                How we help
              </h2>
            </div>
            <span className="text-xs font-mono text-gray-400">
              Select a pillar to inspect specific borrower preparation scope
            </span>
          </div>

          {/* Pillar Selector Tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {HOW_WE_HELP_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const isActive = pillar.id === activePillar;

              return (
                <button
                  key={pillar.id}
                  onClick={() => setActivePillar(pillar.id)}
                  className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                    isActive
                      ? "bg-navy-900 border-gold-400 shadow-lg shadow-gold-950/40"
                      : "bg-white/[0.02] border-white/5 hover:border-white/15"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-8 h-8 rounded flex items-center justify-center ${
                      isActive ? "bg-gold-500 text-navy-950" : "bg-white/5 text-gold-400"
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">
                      {pillar.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-white leading-snug">
                    {pillar.shortTitle}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Full Content Card */}
          {(() => {
            const current = HOW_WE_HELP_PILLARS.find(p => p.id === activePillar) || HOW_WE_HELP_PILLARS[0];
            const Icon = current.icon;

            return (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#070D1E] via-[#050914] to-black border border-gold-400/30 shadow-xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-gold-400/10 text-gold-400 text-xs font-mono">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{current.badge} • Core Scope</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-serif text-white leading-snug">
                      {current.title}
                    </h3>

                    <blockquote className="border-l-2 border-gold-400 pl-4 italic text-sm text-gold-200/90 font-sans">
                      "{current.quote}"
                    </blockquote>

                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-light">
                      {current.description}
                    </p>

                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400">
                        Preparation Actions &amp; Deliverables
                      </h4>
                      <ul className="space-y-2">
                        {current.bulletPoints.map((bp, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{bp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right side metric summary card */}
                  <div className="p-6 rounded-xl bg-black/40 border border-white/10 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <span className="text-[10px] font-mono tracking-widest text-gold-400 uppercase block">
                        Underwriting Readiness Metric
                      </span>
                      <div>
                        <div className="text-4xl font-serif font-bold text-white">
                          {current.metricValue}
                        </div>
                        <div className="text-xs font-mono text-gray-400 mt-1">
                          {current.metricLabel}
                        </div>
                      </div>

                      <div className="p-3.5 rounded-lg bg-white/5 border border-white/5 space-y-2 text-xs text-gray-300">
                        <div className="font-semibold text-white flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-gold-400" />
                          <span>Standardized Coordination</span>
                        </div>
                        <p className="text-gray-400 text-[11px] leading-relaxed">
                          Yonas Capital structures financial materials into formats directly recognized by institutional underwriters and commercial credit committees.
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleCta(`Readiness Consultation - ${current.shortTitle}`)}
                      className="w-full py-3 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Inquire About {current.shortTitle}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })()}
        </div>

        {/* ========================================================= */}
        {/* SUPPORT FOR DIFFERENT FINANCING GOALS */}
        {/* ========================================================= */}
        <div className="space-y-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-mono tracking-widest text-gold-400 uppercase font-semibold">
              Objective-Driven Coverage
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif text-white">
              Support for your business and property goals
            </h2>
            <p className="text-sm sm:text-base text-gray-300">
              Whether you represent an enterprise expanding operations, a property developer coordinating construction bridges, or an investor scaling multi-unit portfolios, preparation is tailored to your objective.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {GOAL_AREAS.map((goal) => {
              const Icon = goal.icon;

              return (
                <div
                  key={goal.id}
                  className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-gold-400/30 transition-all flex flex-col justify-between space-y-5 group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-lg bg-gold-400/10 border border-gold-400/20 flex items-center justify-center text-gold-400 group-hover:bg-gold-500 group-hover:text-navy-950 transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider px-2 py-0.5 rounded bg-white/5">
                        {goal.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-serif text-white group-hover:text-gold-300 transition-colors">
                      {goal.title}
                    </h3>

                    <p className="text-xs text-gray-300 leading-relaxed font-light">
                      {goal.lead}
                    </p>

                    <div className="pt-2 border-t border-white/5 space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">
                        Included Preparation
                      </span>
                      <ul className="space-y-1.5">
                        {goal.items.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-gray-400">
                            <span className="text-gold-400 mt-1">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCta(`Goal Inquiry - ${goal.title}`)}
                    className="w-full py-2.5 rounded bg-white/5 hover:bg-gold-500/20 text-gray-300 hover:text-white border border-white/10 hover:border-gold-400/30 text-xs font-mono transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Prepare {goal.title} Package</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-gold-400" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* ========================================================= */}
        {/* INTERACTIVE FINANCING READINESS SIMULATOR */}
        {/* ========================================================= */}
        <div className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-gradient-to-br from-[#060D1E] to-[#030610] border border-gold-400/20 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono tracking-widest text-gold-400 uppercase font-semibold">
              Interactive Assessment Tool
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif text-white">
              Evaluate Your Financing Readiness Score
            </h2>
            <p className="text-xs sm:text-sm text-gray-400">
              Test your financial presentation readiness before scheduling an underwriter discussion. See estimated turnaround velocity and package clearance.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Inputs Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Goal Category Selector */}
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-gray-300 block">
                  Financing Objective
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: "business", label: "Business Expansion" },
                    { id: "commercial", label: "Commercial RE" },
                    { id: "residential", label: "Residential / HELOC" },
                    { id: "dscr", label: "DSCR Investment" }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSimGoal(cat.id)}
                      className={`px-3 py-2 rounded text-xs font-mono text-center border transition-all cursor-pointer ${
                        simGoal === cat.id
                          ? "bg-gold-500 text-navy-950 font-semibold border-gold-400"
                          : "bg-white/5 text-gray-300 border-white/5 hover:border-white/20"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Loan Sizing Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-gray-300">Target Financing Amount</span>
                  <span className="text-gold-400 font-bold">${simAmount.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={250000}
                  max={15000000}
                  step={250000}
                  value={simAmount}
                  onChange={(e) => setSimAmount(Number(e.target.value))}
                  className="w-full accent-gold-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                  <span>$250,000</span>
                  <span>$7,500,000</span>
                  <span>$15,000,000+</span>
                </div>
              </div>

              {/* Available Documentation Checklist */}
              <div className="space-y-3">
                <label className="text-xs font-mono uppercase text-gray-300 block">
                  Current Document Availability
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <label className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:border-white/10 cursor-pointer text-xs">
                    <input 
                      type="checkbox" 
                      checked={hasTaxReturns} 
                      onChange={(e) => setHasTaxReturns(e.target.checked)}
                      className="accent-gold-500 rounded"
                    />
                    <span className="text-gray-300">2-Year Tax Returns &amp; P&amp;L Statements</span>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:border-white/10 cursor-pointer text-xs">
                    <input 
                      type="checkbox" 
                      checked={hasDebtSchedule} 
                      onChange={(e) => setHasDebtSchedule(e.target.checked)}
                      className="accent-gold-500 rounded"
                    />
                    <span className="text-gray-300">Schedule of Real Estate / Outstanding Debt</span>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:border-white/10 cursor-pointer text-xs">
                    <input 
                      type="checkbox" 
                      checked={hasProForma} 
                      onChange={(e) => setHasProForma(e.target.checked)}
                      className="accent-gold-500 rounded"
                    />
                    <span className="text-gray-300">Projected Pro-Forma &amp; Use-of-Funds Memo</span>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5 hover:border-white/10 cursor-pointer text-xs">
                    <input 
                      type="checkbox" 
                      checked={hasCollateralAudit} 
                      onChange={(e) => setHasCollateralAudit(e.target.checked)}
                      className="accent-gold-500 rounded"
                    />
                    <span className="text-gray-300">Collateral Valuation or Recent Appraisals</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Simulated Score Output */}
            <div className="p-6 rounded-xl bg-black/60 border border-gold-400/30 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-[10px] font-mono tracking-widest text-gold-400 uppercase block">
                  Simulated Readiness Score
                </span>

                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-serif font-bold text-white">{readinessScore}</span>
                  <span className="text-sm font-mono text-gray-400">/ 100</span>
                </div>

                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full rounded-full transition-all duration-500"
                    style={{ width: `${readinessScore}%` }}
                  />
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-gray-300">
                    <span>Estimated Underwriting Turnaround:</span>
                    <span className="font-mono text-gold-400">
                      {readinessScore > 85 ? "12 - 16 Days" : readinessScore > 65 ? "18 - 25 Days" : "30+ Days"}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Readiness Package Status:</span>
                    <span className={`font-mono ${readinessScore > 85 ? "text-emerald-400" : "text-amber-400"}`}>
                      {readinessScore > 85 ? "High-Clearance Ready" : "Document Gaps Identified"}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleCta(`Readiness Score: ${readinessScore}/100 - ${simGoal.toUpperCase()}`)}
                className="w-full py-3 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Request Custom Preparation Plan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* THREE STEPS TO GET STARTED (PROGRESS INDICATOR & HOVER ANIMATIONS) */}
        {/* ========================================================= */}
        <div className="space-y-10" id="three-steps-to-get-started">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono tracking-widest text-gold-400 uppercase font-semibold inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/10 border border-gold-400/20">
              <Compass className="w-3.5 h-3.5 text-gold-400" />
              Three Steps to Get Started • Sovereign Underwriting Track
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif text-white">
              Three Steps to Get Started
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              A straightforward way to get started — Three defined stages from initial objective to an organized, underwriter-ready financing presentation. Hover over or click each step to trigger interactive step-by-step progress animations, milestone tracking, and immediate underwriting feedback.
            </p>
          </div>

          {/* ========================================================= */}
          {/* STEP-BY-STEP PROGRESS INDICATOR HUD */}
          {/* ========================================================= */}
          <div className="rounded-2xl bg-gradient-to-br from-[#060D1F] via-[#050A19] to-[#02050E] border border-gold-400/30 p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-8 backdrop-blur-md">
            
            {/* Ambient dynamic glow positioned relative to active step */}
            <div 
              className="absolute -top-24 w-80 h-80 bg-gold-400/15 blur-[90px] rounded-full pointer-events-none transition-all duration-700 ease-out"
              style={{
                left: activeStep === 0 ? "16%" : activeStep === 1 ? "50%" : "84%",
                transform: "translateX(-50%)"
              }}
            />

            {/* Tracker Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold-400/15 border border-gold-400/30 flex items-center justify-center text-gold-400 shrink-0 shadow-lg shadow-gold-500/10">
                  <Sparkles className="w-5 h-5 text-gold-400 animate-pulse" />
                </div>
                <div>
                  <div className="text-[10px] font-mono tracking-widest text-gold-400 uppercase font-semibold flex items-center gap-2">
                    <span>Preparation Journey Tracker</span>
                    {hoveredStepIndex !== null && (
                      <span className="px-2 py-0.2 rounded bg-gold-400/20 text-gold-200 border border-gold-400/40 text-[9px] animate-pulse">
                        Hover Feedback Active
                      </span>
                    )}
                  </div>
                  <div className="text-base sm:text-lg font-serif text-white flex items-center gap-2">
                    <span>{START_STEPS[activeStep].statusBadge}</span>
                    <span className="text-xs font-mono text-gold-300 bg-gold-400/15 px-2.5 py-0.5 rounded border border-gold-400/30 font-bold">
                      {START_STEPS[activeStep].completionPercentage}% Ready
                    </span>
                  </div>
                </div>
              </div>

              {/* Status, Velocity, and Hover Interactive Mode Chips */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-xs font-mono text-gray-300">
                  <Clock className="w-3.5 h-3.5 text-gold-400" />
                  <span>Velocity: <strong className="text-white font-medium">{START_STEPS[activeStep].timeline}</strong></span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold-400/10 border border-gold-400/30 text-xs font-mono text-gold-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Step {activeStep + 1} of 3 {hoveredStepIndex !== null ? "Previewed" : "Selected"}</span>
                </div>
              </div>
            </div>

            {/* Interactive Progress Rail with 3 Interactive Milestones */}
            <div className="relative pt-6 pb-4 px-3 sm:px-8">
              
              {/* Progress Rail Track with Shimmer & Glow */}
              <div className="relative h-3 sm:h-3.5 w-full bg-black/70 border border-white/15 rounded-full overflow-hidden shadow-inner p-0.5 step-rail-hover-glow">
                <motion.div
                  className={`h-full rounded-full relative transition-all duration-300 step-progress-bar-anim ${
                    hoveredStepIndex !== null ? "step-beam-active shadow-[0_0_12px_rgba(226,205,149,0.9)]" : "bg-gradient-to-r from-amber-500 via-gold-400 to-emerald-400"
                  }`}
                  initial={false}
                  animate={{
                    width: activeStep === 0 ? "33.33%" : activeStep === 1 ? "66.66%" : "100%"
                  }}
                  transition={{ type: "spring", stiffness: 280, damping: 26 }}
                >
                  {/* Glowing Leading Edge */}
                  <div className="absolute right-0 top-0 bottom-0 w-4 bg-white blur-[2px] opacity-90" />
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_8px_#FFF]" />
                </motion.div>
              </div>

              {/* 3 Milestone Circular Nodes with CSS Hover Animation */}
              <div className="relative flex justify-between items-center -mt-4 sm:-mt-4.5">
                {START_STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  const isNodeActive = idx === activeStep;
                  const isNodeCompleted = idx < activeStep || (activeStep === 2 && idx === 2);
                  const isHovered = hoveredStepIndex === idx;

                  return (
                    <div 
                      key={step.step}
                      className="flex flex-col items-center group cursor-pointer relative"
                      onClick={() => setSelectedStepIndex(idx)}
                      onMouseEnter={() => setHoveredStepIndex(idx)}
                      onMouseLeave={() => setHoveredStepIndex(null)}
                    >
                      {/* Floating Tooltip Bubble on Hover */}
                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.9 }}
                            animate={{ opacity: 1, y: -4, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.9 }}
                            transition={{ duration: 0.15 }}
                            className="absolute -top-11 px-2.5 py-1 rounded bg-black/90 border border-gold-400/60 shadow-xl shadow-gold-500/20 text-[10px] font-mono text-gold-200 whitespace-nowrap z-30 pointer-events-none"
                          >
                            <span className="text-white font-semibold">Step {step.step}:</span> {step.phase} ({step.completionPercentage}%)
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="relative">
                        {/* CSS Ripple Ring on Hover */}
                        {(isHovered || isNodeActive) && (
                          <span className="absolute -inset-2.5 rounded-full border-2 border-gold-400/70 step-ripple-anim pointer-events-none" />
                        )}

                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.22 }}
                          whileTap={{ scale: 0.92 }}
                          className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-300 relative z-20 cursor-pointer step-node-hover-bounce ${
                            isNodeActive
                              ? "bg-gradient-to-br from-gold-300 via-gold-400 to-amber-500 text-navy-950 font-bold shadow-xl shadow-gold-500/40 ring-4 ring-gold-400/40 step-node-active-anim"
                              : isNodeCompleted
                              ? "bg-emerald-500/90 text-navy-950 font-bold shadow-lg shadow-emerald-500/25 border border-emerald-400 hover:ring-2 hover:ring-emerald-300"
                              : "bg-[#0A1329] border border-white/20 text-gray-400 hover:border-gold-400 hover:text-white"
                          }`}
                        >
                          {isNodeCompleted ? (
                            <Check className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                          ) : (
                            <span className="text-xs sm:text-sm font-mono font-bold">
                              {step.step}
                            </span>
                          )}
                        </motion.button>
                      </div>

                      {/* Milestone Label */}
                      <span className={`mt-2.5 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-center transition-colors duration-200 ${
                        isNodeActive 
                          ? "text-gold-300 font-bold drop-shadow-[0_0_8px_rgba(226,205,149,0.5)]" 
                          : isNodeCompleted 
                          ? "text-emerald-400 font-medium" 
                          : "text-gray-400 group-hover:text-gold-200"
                      }`}>
                        {step.phase}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Immediate Feedback & Clarifying HUD Box */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="p-5 sm:p-6 rounded-xl bg-black/55 border border-gold-400/25 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center shadow-xl"
              >
                {/* Left: Step Overview & Clarifying Guidance */}
                <div className="lg:col-span-2 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono uppercase text-gold-400 tracking-wider font-semibold">
                      Step {START_STEPS[activeStep].step} Focus • {START_STEPS[activeStep].phase}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-300">
                      Est. Timeline: {START_STEPS[activeStep].timeline}
                    </span>
                    {hoveredStepIndex !== null && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-gold-400/20 text-gold-300 border border-gold-400/30">
                        Interactive Hover Insight
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg sm:text-xl font-serif text-white">
                    {START_STEPS[activeStep].title}
                  </h3>

                  {/* Immediate Feedback Insight */}
                  <div className="p-3.5 rounded-lg bg-gold-400/5 border border-gold-400/20 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-gold-200/95 leading-relaxed font-light">
                      <strong className="text-gold-300 font-medium">Underwriting Impact: </strong>
                      {START_STEPS[activeStep].clarityInsight}
                    </p>
                  </div>
                </div>

                {/* Right: Stage Deliverables List */}
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">
                      Step {START_STEPS[activeStep].step} Deliverables
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold">
                      {START_STEPS[activeStep].completionPercentage}% Prepared
                    </span>
                  </div>
                  <ul className="space-y-1.5">
                    {START_STEPS[activeStep].deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

          {/* ========================================================= */}
          {/* 3 STEP CARDS WITH REAL-TIME HOVER CSS ANIMATIONS & FEEDBACK */}
          {/* ========================================================= */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {START_STEPS.map((stepItem, idx) => {
              const Icon = stepItem.icon;
              const isHoveredOrActive = idx === activeStep;
              const isCompleted = idx < activeStep;
              const isHovered = hoveredStepIndex === idx;

              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  onMouseEnter={() => setHoveredStepIndex(idx)}
                  onMouseLeave={() => setHoveredStepIndex(null)}
                  onClick={() => setSelectedStepIndex(idx)}
                  className={`p-6 sm:p-7 rounded-2xl transition-all duration-300 space-y-5 relative cursor-pointer flex flex-col justify-between step-shimmer-card step-card-hover-feedback ${
                    isHoveredOrActive
                      ? "bg-gradient-to-b from-[#0E1B40] via-[#09132E] to-[#040815] border-2 border-gold-400 shadow-2xl shadow-gold-500/25 ring-2 ring-gold-400/40 is-step-active"
                      : "bg-white/[0.02] border border-white/10 hover:border-gold-400/50 hover:bg-white/[0.04] opacity-85 hover:opacity-100"
                  }`}
                >
                  {/* Top CSS Animated Progress Indicator Bar for this Step Card */}
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ease-out ${
                        isHoveredOrActive 
                          ? "w-full step-beam-active shadow-[0_0_10px_rgba(226,205,149,0.8)]" 
                          : isCompleted 
                          ? "w-full bg-emerald-500" 
                          : "w-0 bg-gold-400/30"
                      }`}
                    />
                  </div>

                  {/* Active step radial glow backdrop */}
                  {isHoveredOrActive && (
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(234,179,8,0.15),transparent_70%)] rounded-2xl pointer-events-none" />
                  )}

                  <div className="space-y-4 relative z-10">
                    {/* Step Card Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className={`text-3xl font-serif font-bold transition-colors ${
                          isHoveredOrActive ? "text-gold-300 drop-shadow-[0_0_8px_rgba(226,205,149,0.4)]" : "text-gold-400/40"
                        }`}>
                          {stepItem.step}
                        </span>
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                          isHoveredOrActive
                            ? "bg-gold-500 text-navy-950 shadow-md shadow-gold-500/40 rotate-3 scale-110"
                            : "bg-gold-400/10 text-gold-400 border border-gold-400/20"
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Status indicator tag */}
                      <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full uppercase tracking-wider transition-all ${
                        isHoveredOrActive
                          ? "bg-gold-400/25 text-gold-200 border border-gold-400/50 font-bold shadow-[0_0_10px_rgba(226,205,149,0.2)]"
                          : isCompleted
                          ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                          : "bg-white/5 text-gray-400 border border-white/5"
                      }`}>
                        {isHovered ? "Hovering" : isHoveredOrActive ? "Active Preview" : isCompleted ? "Stage Cleared" : `Step ${idx + 1}`}
                      </span>
                    </div>

                    {/* Step Title & Core Value */}
                    <div>
                      <h3 className={`text-lg sm:text-xl font-serif leading-snug transition-colors ${
                        isHoveredOrActive ? "text-white" : "text-gray-100"
                      }`}>
                        {stepItem.title}
                      </h3>
                      <p className="text-xs text-gold-300/90 font-medium mt-1">
                        {stepItem.desc}
                      </p>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed font-light">
                      {stepItem.detail}
                    </p>

                    {/* Stage Deliverables checklist within card */}
                    <div className="pt-3 border-t border-white/10 space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase text-gray-400 tracking-wider">
                        <span>Preparation Deliverables</span>
                        <span className="text-gold-400 font-semibold">{stepItem.completionPercentage}%</span>
                      </div>
                      <ul className="space-y-1.5">
                        {stepItem.deliverables.map((deliv, dIdx) => (
                          <li key={dIdx} className="flex items-start gap-2 text-[11px] text-gray-300">
                            <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 transition-colors ${
                              isHoveredOrActive ? "text-emerald-400" : "text-gray-400"
                            }`} />
                            <span className={isHoveredOrActive ? "text-gray-200" : "text-gray-400"}>
                              {deliv}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Step Action Trigger */}
                  <div className="pt-2 relative z-10">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCta(`Step ${stepItem.step}: ${stepItem.title}`);
                      }}
                      className={`w-full py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                        isHoveredOrActive
                          ? "bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold shadow-lg shadow-gold-500/25"
                          : "bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10"
                      }`}
                    >
                      <span>
                        {idx === 0 
                          ? "1. Share Objectives" 
                          : idx === 1 
                          ? "2. Start Preparation" 
                          : "3. Launch Placement"}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ========================================================= */}
        {/* COMPLIANCE & REGULATORY BADGE LIST: SAFE ACT, TILA & RESPA */}
        {/* ========================================================= */}
        <div id="compliance-regulatory-section" className="rounded-3xl bg-gradient-to-b from-[#091124] via-[#050B17] to-[#02050D] border-2 border-gold-400/35 p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden space-y-10">
          
          {/* Ambient Lighting & Sheen */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-[130px] pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[130px] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(rgba(226,205,149,0.04)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-8 relative z-10">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full gold-glass-chip text-gold-300 text-xs font-mono uppercase tracking-widest font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                  <span>Statutory Governance // Consumer Financial Protection</span>
                </div>

                {/* Real-time Compliance Monitoring Active Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-mono font-semibold shadow-[0_0_15px_rgba(16,185,129,0.25)] compliance-verified-chip">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 compliance-beacon-pulse"></span>
                  </span>
                  <span className="tracking-wider uppercase text-[11px] font-bold">VERIFIED</span>
                  <span className="text-gray-300 text-[10px] hidden sm:inline">• Real-Time Compliance Monitoring Active</span>
                </div>
              </div>

              <h2 className="text-2xl sm:text-4xl font-serif text-white leading-tight">
                Compliance &amp; Regulatory Standards: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-amber-200 to-gold-400">
                  Commitment to the SAFE Act, TILA &amp; RESPA
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                As a licensed Independent Mortgage Lending Officer (<strong className="text-white">NMLS ID: 2643979</strong>), Yonas operates in strict compliance with federal statutes and state supervisory authorities. We uphold full APR transparency, absolute anti-steering fiduciary discipline, and zero tolerance for settlement referral kickbacks.
              </p>
            </div>

            {/* Action Bar: Download Compliance Report Button & Filter Switcher */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleDownloadReport}
                disabled={isDownloadingReport}
                className="px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer gold-glass-chip hover:border-gold-400 text-gold-300 hover:text-white shadow-lg hover:shadow-gold-500/20 active:scale-95 disabled:opacity-50 interactive-btn-glow"
                title="Download simulated PDF of current compliance audit verification"
              >
                {isDownloadingReport ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-gold-400" />
                    <span>Compiling PDF Report...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5 text-gold-400" />
                    <span>Download Compliance Report</span>
                  </>
                )}
              </button>

              {/* Filter / View Switcher */}
              <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-black/60 border border-white/10 shrink-0">
                <button
                  type="button"
                  onClick={() => setComplianceTab("all")}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                    complianceTab === "all"
                      ? "bg-gradient-to-r from-gold-500 to-amber-500 text-navy-950 font-bold shadow-md shadow-gold-500/20"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  All 4 Standards
                </button>
                <button
                  type="button"
                  onClick={() => setComplianceTab("statutory")}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                    complianceTab === "statutory"
                      ? "bg-gradient-to-r from-gold-500 to-amber-500 text-navy-950 font-bold shadow-md shadow-gold-500/20"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Statutory Mandates
                </button>
                <button
                  type="button"
                  onClick={() => setComplianceTab("borrowerRights")}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                    complianceTab === "borrowerRights"
                      ? "bg-gradient-to-r from-gold-500 to-amber-500 text-navy-950 font-bold shadow-md shadow-gold-500/20"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  Borrower Protections
                </button>
              </div>
            </div>
          </div>

          {/* Visual Badge Cards Grid with Gold-Trimmed Glass-Panels */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 relative z-10">
            {COMPLIANCE_BADGES.map((badge, idx) => {
              const Icon = badge.icon;
              const isSelected = selectedComplianceIdx === idx;

              return (
                <div
                  key={badge.id}
                  onClick={() => setSelectedComplianceIdx(idx)}
                  className={`gold-glass-panel rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between group cursor-pointer transition-all duration-300 step-shimmer-card step-card-hover-feedback interactive-card-hover ${
                    isSelected
                      ? "ring-2 ring-gold-400/80 shadow-[0_0_35px_rgba(217,163,60,0.25)] border-gold-400 is-step-active"
                      : "hover:border-gold-400/60"
                  }`}
                >
                  {/* Top Status & Gold Icon Row */}
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      {/* Gold-trimmed glass icon medallion */}
                      <div className="gold-glass-icon-wrapper w-14 h-14 rounded-2xl flex items-center justify-center text-gold-300 shadow-xl group-hover:scale-105 transition-transform duration-300">
                        <Icon className="w-7 h-7 text-gold-300 drop-shadow-[0_2px_8px_rgba(226,205,149,0.5)] interactive-icon-bounce" />
                      </div>

                      {/* Visual 'Verified' Status Badges with Pulse Animation */}
                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider bg-emerald-950/80 text-emerald-300 border border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.25)] compliance-verified-chip">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 compliance-beacon-pulse"></span>
                          </span>
                          <span className="text-emerald-200 uppercase">VERIFIED</span>
                        </span>

                        <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-semibold gold-glass-chip text-gold-300 border border-gold-400/30">
                          {badge.statusBadge}
                        </span>
                      </div>
                    </div>

                    {/* Badge Title & Statute Code */}
                    <div className="space-y-1">
                      <div className="text-[10px] font-mono font-semibold tracking-wider text-gold-400/80 uppercase">
                        {badge.badgeLabel}
                      </div>
                      <h3 className="text-xl font-serif text-white font-bold group-hover:text-gold-200 transition-colors">
                        {badge.shortTitle}
                      </h3>
                      <div className="text-[11px] font-mono text-gray-400 line-clamp-1">
                        {badge.codification}
                      </div>
                    </div>

                    {/* Fiduciary Commitment Callout */}
                    <div className="p-3 rounded-xl bg-black/40 border border-gold-400/20 text-xs text-gold-100/90 leading-relaxed font-sans italic border-l-2 border-l-gold-400">
                      "{badge.fiduciaryCommitment}"
                    </div>

                    {/* Dynamic Tab-based or Overview Content */}
                    <div className="space-y-2 pt-1">
                      {complianceTab === "all" && (
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400 block font-semibold">
                            Core Statutory Obligations
                          </span>
                          {badge.statutoryMandates.slice(0, 2).map((mandate, mIdx) => (
                            <div key={mIdx} className="flex items-start gap-2 text-xs text-gray-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span className="line-clamp-2">{mandate.rule}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {complianceTab === "statutory" && (
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400 block font-semibold">
                            Mandated Rules
                          </span>
                          {badge.statutoryMandates.map((m, mIdx) => (
                            <div key={mIdx} className="text-xs text-gray-300 flex items-start gap-1.5">
                              <span className="text-gold-400 font-bold">•</span>
                              <span className="line-clamp-2">{m.rule}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {complianceTab === "borrowerRights" && (
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 block font-semibold">
                            Guaranteed Protections
                          </span>
                          {badge.borrowerProtections.map((p, pIdx) => (
                            <div key={pIdx} className="text-xs text-gray-300 flex items-start gap-1.5">
                              <Check className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                              <span className="line-clamp-2">{p}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bottom Verification Metric & Inspection Trigger */}
                  <div className="pt-4 mt-4 border-t border-white/10 space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-gray-400 text-[11px]">{badge.verificationMetric.label}:</span>
                      <span className="text-gold-300 font-bold">{badge.verificationMetric.value}</span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedComplianceIdx(idx);
                        setShowStatuteModal(true);
                      }}
                      className={`w-full py-2 px-3 rounded-lg text-xs font-mono transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        isSelected
                          ? "bg-gold-500 text-navy-950 font-bold shadow-md shadow-gold-500/20 hover:bg-gold-400"
                          : "bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10"
                      }`}
                    >
                      <Info className="w-3.5 h-3.5 text-current" />
                      <span>Inspect Legal Safeguards</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Compliance Deep-Inspector Console */}
          {(() => {
            const activeBadge = COMPLIANCE_BADGES[selectedComplianceIdx] || COMPLIANCE_BADGES[0];
            const ActiveIcon = activeBadge.icon;

            return (
              <motion.div
                key={activeBadge.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="p-6 sm:p-8 rounded-2xl bg-black/60 border-2 border-gold-400/40 relative overflow-hidden shadow-2xl relative z-10 space-y-6"
              >
                {/* Console Top Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="gold-glass-icon-wrapper w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-gold-300 shrink-0 shadow-xl">
                      <ActiveIcon className="w-7 h-7 sm:w-8 sm:h-8 text-gold-300" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        {/* Real-time Verified Status Badge with Pulse Animation */}
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 font-mono text-[11px] font-bold shadow-[0_0_12px_rgba(16,185,129,0.25)] compliance-verified-chip">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 compliance-beacon-pulse"></span>
                          </span>
                          <span>VERIFIED • REAL-TIME ACTIVE</span>
                        </div>

                        <span className="px-2.5 py-0.5 rounded bg-gold-400/15 border border-gold-400/30 text-gold-300 font-mono text-xs uppercase font-bold tracking-wider">
                          {activeBadge.badgeLabel}
                        </span>
                        <span className="text-gray-500">•</span>
                        <span className="text-xs font-mono text-gray-400">
                          {activeBadge.regulatoryAuthority}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-serif text-white font-medium mt-1">
                        {activeBadge.fullTitle}
                      </h3>
                      <p className="text-xs font-mono text-gold-400 mt-0.5">
                        {activeBadge.codification} ({activeBadge.governingStatute})
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleDownloadReport}
                      disabled={isDownloadingReport}
                      className="px-3.5 py-2.5 rounded-lg bg-black/60 hover:bg-black/90 border border-gold-400/40 text-gold-300 hover:text-white font-mono text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50 interactive-btn-glow"
                      title="Download full statutory compliance report PDF"
                    >
                      {isDownloadingReport ? (
                        <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                      ) : (
                        <Download className="w-4 h-4 text-gold-400" />
                      )}
                      <span>Download Audit PDF</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowStatuteModal(true)}
                      className="px-4 py-2.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold font-mono text-xs transition-all shadow-md shadow-gold-500/20 flex items-center gap-2 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Full Statutory Dossier</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCta(`Compliance Consultation: ${activeBadge.shortTitle}`)}
                      className="px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 font-mono text-xs transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <span>Inquire With MLO</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
                    </button>
                  </div>
                </div>

                {/* Narrative Summary */}
                <p className="text-sm text-gray-200 font-light leading-relaxed">
                  {activeBadge.description}
                </p>

                {/* 2-Column Statutory Mandates vs. Borrower Protections */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
                  {/* Left Column: Statutory Originator Mandates */}
                  <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-white/10">
                      <div className="flex items-center gap-2 text-gold-400 font-mono text-xs font-bold uppercase tracking-wider">
                        <Lock className="w-4 h-4 text-gold-400" />
                        <span>Statutory Originator Mandates</span>
                      </div>
                      <span className="text-[10px] font-mono text-gray-400">Enforced by CFPB</span>
                    </div>

                    <div className="space-y-3">
                      {activeBadge.statutoryMandates.map((mandate, mIdx) => (
                        <div key={mIdx} className="space-y-1">
                          <div className="text-xs font-semibold text-white flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>{mandate.rule}</span>
                          </div>
                          <p className="text-xs text-gray-300 font-light pl-5 leading-relaxed">
                            {mandate.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Borrower Protections & Rights */}
                  <div className="p-5 rounded-xl bg-white/[0.02] border border-white/10 space-y-4">
                    <div className="flex items-center justify-between pb-2 border-b border-white/10">
                      <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        <span>Borrower Protections &amp; Guarantees</span>
                      </div>
                      <span className="text-[10px] font-mono text-gray-400">Guaranteed Rights</span>
                    </div>

                    <div className="space-y-3">
                      {activeBadge.borrowerProtections.map((protection, pIdx) => (
                        <div key={pIdx} className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
                          <div className="flex items-start gap-2.5 text-xs text-gray-200">
                            <span className="w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono text-[10px] font-bold shrink-0 mt-0.5">
                              0{pIdx + 1}
                            </span>
                            <span className="leading-relaxed">{protection}</span>
                          </div>
                        </div>
                      ))}

                      <div className="p-3 rounded-lg gold-glass-chip flex items-center justify-between gap-3 text-xs">
                        <div>
                          <span className="text-gold-300 font-mono font-bold block">
                            {activeBadge.verificationMetric.label}
                          </span>
                          <span className="text-gray-400 text-[11px]">
                            {activeBadge.verificationMetric.sublabel}
                          </span>
                        </div>
                        <span className="px-3 py-1 rounded bg-black/60 border border-gold-400/40 text-gold-300 font-mono font-bold text-sm shrink-0">
                          {activeBadge.verificationMetric.value}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Sovereign Accountability Note */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-gold-950/40 via-navy-950/60 to-gold-950/40 border border-gold-400/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
                  <div className="flex items-center gap-3">
                    <div className="relative flex h-3 w-3 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400 compliance-beacon-pulse"></span>
                    </div>
                    <span className="text-gray-300">
                      Real-Time Compliance Monitoring: <strong className="text-emerald-300">Active &amp; Verified</strong> • NMLS ID #2643979
                    </span>
                  </div>
                  <span className="text-gold-300 text-[11px] underline cursor-pointer" onClick={() => setShowStatuteModal(true)}>
                    Read Full Consumer Rights Documentation →
                  </span>
                </div>
              </motion.div>
            );
          })()}

        </div>

        {/* ========================================================= */}
        {/* EXECUTIVE INQUIRY ACCORDION */}
        {/* ========================================================= */}
        <ExecutiveInquiryAccordion 
          divisionName="Yonas Capital Investment & Lending Services LLC"
          divisionId="lending"
          onAction={handleCta}
        />

        {/* ========================================================= */}
        {/* REGULATORY DISCLAIMER & LICENSING NOTICE */}
        {/* ========================================================= */}
        <div className="p-6 sm:p-8 rounded-2xl bg-[#030610] border-2 border-gold-400/30 space-y-4 text-xs text-gray-300 font-sans leading-relaxed relative overflow-hidden shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5 text-gold-400 font-mono text-xs uppercase tracking-wider font-semibold">
              <BadgeCheck className="w-5 h-5 text-gold-400 shrink-0" />
              <span>Official Licensure &amp; Regulatory Disclosures</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded bg-gold-400/10 border border-gold-400/40 text-gold-300 font-mono text-xs uppercase font-bold tracking-widest shadow-sm">
                NMLS ID: 2643979
              </span>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-300 font-semibold px-2.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 shadow-sm compliance-verified-chip">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 compliance-beacon-pulse"></span>
                </span>
                <span>Verified Active Compliance Monitoring</span>
              </div>
            </div>
          </div>

          {/* Gold-trimmed Glass Badge Strip for SAFE Act, TILA, RESPA */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 py-1">
            <div className="p-3 rounded-xl gold-glass-chip flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg gold-glass-icon-wrapper flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 text-gold-300" />
              </div>
              <div>
                <span className="text-[11px] font-mono font-bold text-white block uppercase">SAFE Act Mandate</span>
                <span className="text-[10px] font-mono text-gold-300">12 U.S.C. § 5101 • NMLS #2643979</span>
              </div>
            </div>

            <div className="p-3 rounded-xl gold-glass-chip flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg gold-glass-icon-wrapper flex items-center justify-center shrink-0">
                <Scale className="w-4 h-4 text-gold-300" />
              </div>
              <div>
                <span className="text-[11px] font-mono font-bold text-white block uppercase">TILA Regulation Z</span>
                <span className="text-[10px] font-mono text-gold-300">15 U.S.C. § 1601 • TRID Disclosures</span>
              </div>
            </div>

            <div className="p-3 rounded-xl gold-glass-chip flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg gold-glass-icon-wrapper flex items-center justify-center shrink-0">
                <Landmark className="w-4 h-4 text-gold-300" />
              </div>
              <div>
                <span className="text-[11px] font-mono font-bold text-white block uppercase">RESPA Regulation X</span>
                <span className="text-[10px] font-mono text-gold-300">12 U.S.C. § 2601 • Section 8 Protection</span>
              </div>
            </div>
          </div>

          <p>
            <strong>Licensure Notice:</strong> Yonas is a licensed Independent Mortgage Lending Officer (<strong className="text-white">NMLS ID: 2643979</strong>). Operating as an independent mortgage originator / broker across multiple wholesale banking partners, we shop loan programs, negotiate wholesale interest rates, and structure financing for qualified home buyers, real estate investors, and commercial clients nationwide.
          </p>

          <p>
            <strong>Yonas Capital Investment &amp; Lending Services LLC</strong> supports borrower readiness, capital planning, financial document preparation, and authorized wholesale lending coordination under the strategic oversight of Yonas Global Group LLC. As an independent brokerage, we work with multiple wholesale lenders rather than a captive single bank. Loan commitments, final rates, and approval contingencies are subject to underwriting evaluation, property appraisal, borrower qualification, and applicable state/federal regulatory guidelines.
          </p>

          <div className="pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-gray-400">
            <span>Sovereign Parent Oversight: Yonas Global Group LLC</span>
            <span>Independent MLO Licensure: NMLS ID 2643979</span>
            <span>Federal Framework: SAFE Act • TILA (Reg Z) • RESPA (Reg X) • ECOA (Reg B)</span>
            <span>Governance Date: October 16, 2026</span>
          </div>
        </div>

      </div>

      {/* ========================================================= */}
      {/* 13-PAGE BUSINESS PLAN DOSSIER MODAL */}
      {/* ========================================================= */}
      <AnimatePresence>
        {showDossierModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-3xl bg-[#070D1E] border border-gold-400/40 rounded-2xl shadow-2xl p-6 sm:p-8 relative max-h-[90vh] flex flex-col justify-between"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowDossierModal(false)}
                className="absolute top-5 right-5 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-gold-400 uppercase tracking-widest">
                  <BookOpen className="w-4 h-4 text-gold-400" />
                  <span>Interactive 13-Page Business Plan &amp; Growth Outline</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <h3 className="text-xl sm:text-2xl font-serif text-white">
                    Page {currentDossierPage} of 13: {DOSSIER_PAGES[currentDossierPage - 1].title}
                  </h3>
                  <span className="text-xs font-mono text-gray-400">
                    Dated: Oct 16, 2026
                  </span>
                </div>

                <div className="text-xs font-mono text-gold-300">
                  {DOSSIER_PAGES[currentDossierPage - 1].subtitle}
                </div>

                <div className="p-5 rounded-xl bg-black/40 border border-white/5 text-sm text-gray-300 leading-relaxed font-light min-h-[160px]">
                  {DOSSIER_PAGES[currentDossierPage - 1].content}
                </div>
              </div>

              {/* Pagination controls */}
              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <button
                  disabled={currentDossierPage <= 1}
                  onClick={() => setCurrentDossierPage(prev => Math.max(1, prev - 1))}
                  className="px-4 py-2 rounded bg-white/5 hover:bg-white/10 disabled:opacity-40 text-xs font-mono text-white transition-all cursor-pointer"
                >
                  Previous Page
                </button>

                <div className="flex items-center gap-1.5 overflow-x-auto max-w-xs px-2 py-1">
                  {DOSSIER_PAGES.map((p) => (
                    <button
                      key={p.page}
                      onClick={() => setCurrentDossierPage(p.page)}
                      className={`w-6 h-6 rounded text-[11px] font-mono transition-all cursor-pointer ${
                        currentDossierPage === p.page
                          ? "bg-gold-500 text-navy-950 font-bold"
                          : "bg-white/5 text-gray-400 hover:text-white"
                      }`}
                    >
                      {p.page}
                    </button>
                  ))}
                </div>

                <button
                  disabled={currentDossierPage >= 13}
                  onClick={() => setCurrentDossierPage(prev => Math.min(13, prev + 1))}
                  className="px-4 py-2 rounded bg-gold-500 hover:bg-gold-400 disabled:opacity-40 text-xs font-mono text-navy-950 font-bold transition-all cursor-pointer"
                >
                  Next Page
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================= */}
      {/* COMPLIANCE & STATUTORY CONSUMER RIGHTS MODAL */}
      {/* ========================================================= */}
      <AnimatePresence>
        {showStatuteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-4xl bg-[#070D1E] border-2 border-gold-400/40 rounded-2xl shadow-2xl p-6 sm:p-8 relative max-h-[92vh] flex flex-col justify-between overflow-y-auto"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setShowStatuteModal(false)}
                className="absolute top-5 right-5 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6">
                <div className="flex items-center gap-2 text-xs font-mono text-gold-400 uppercase tracking-widest">
                  <ShieldCheck className="w-4 h-4 text-gold-400" />
                  <span>Federal Statutory Disclosures &amp; Consumer Rights Reference</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-2">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-serif text-white">
                      {COMPLIANCE_BADGES[selectedComplianceIdx].fullTitle}
                    </h3>
                    <p className="text-xs font-mono text-gold-300 mt-1">
                      {COMPLIANCE_BADGES[selectedComplianceIdx].codification} • Enforced by {COMPLIANCE_BADGES[selectedComplianceIdx].regulatoryAuthority}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 font-mono text-xs font-bold shadow-[0_0_12px_rgba(16,185,129,0.25)] compliance-verified-chip">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 compliance-beacon-pulse"></span>
                      </span>
                      <span>VERIFIED • REAL-TIME ACTIVE</span>
                    </span>
                    <span className="px-3 py-1 rounded-full gold-glass-chip text-gold-300 font-mono text-xs font-bold">
                      {COMPLIANCE_BADGES[selectedComplianceIdx].statusBadge}
                    </span>
                  </div>
                </div>

                {/* Badge selector pills inside modal */}
                <div className="flex flex-wrap gap-2">
                  {COMPLIANCE_BADGES.map((b, idx) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setSelectedComplianceIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                        selectedComplianceIdx === idx
                          ? "bg-gold-500 text-navy-950 font-bold shadow-md"
                          : "bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10"
                      }`}
                    >
                      {b.shortTitle}
                    </button>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-black/40 border border-gold-400/20 text-xs text-gray-300 leading-relaxed font-light space-y-2">
                  <div className="font-mono text-gold-400 uppercase text-[11px] font-bold">
                    Statutory Executive Summary
                  </div>
                  <p>{COMPLIANCE_BADGES[selectedComplianceIdx].description}</p>
                  <p className="italic text-gold-200/90 pt-1 border-t border-white/5">
                    "{COMPLIANCE_BADGES[selectedComplianceIdx].fiduciaryCommitment}"
                  </p>
                </div>

                {/* Statutory Mandates Grid */}
                <div className="space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-gold-400 font-semibold flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Statutory Mandates &amp; Legal Requirements</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {COMPLIANCE_BADGES[selectedComplianceIdx].statutoryMandates.map((m, mIdx) => (
                      <div key={mIdx} className="p-3.5 rounded-lg bg-white/[0.03] border border-white/10 space-y-1">
                        <span className="text-xs font-bold text-white block">
                          {m.rule}
                        </span>
                        <p className="text-xs text-gray-400 font-light leading-relaxed">
                          {m.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Guaranteed Consumer Protections */}
                <div className="space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Enforced Borrower Rights &amp; Protections</span>
                  </div>
                  <div className="space-y-2">
                    {COMPLIANCE_BADGES[selectedComplianceIdx].borrowerProtections.map((p, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5 p-3 rounded-lg bg-emerald-950/20 border border-emerald-500/20 text-xs text-gray-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer Controls */}
              <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-mono text-gray-400">
                  MLO Verification: <span className="text-gold-300 font-bold">NMLS ID: 2643979</span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadReport}
                    disabled={isDownloadingReport}
                    className="px-4 py-2.5 rounded-lg bg-black/60 hover:bg-black/90 border border-gold-400/40 text-gold-300 hover:text-white font-mono text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isDownloadingReport ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-gold-400" />
                    ) : (
                      <Download className="w-3.5 h-3.5 text-gold-400" />
                    )}
                    <span>Download Report (PDF)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowStatuteModal(false);
                      handleCta(`Compliance Inquiry: ${COMPLIANCE_BADGES[selectedComplianceIdx].shortTitle}`);
                    }}
                    className="px-5 py-2.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold font-mono text-xs transition-all shadow-md cursor-pointer"
                  >
                    Request Compliance Briefing
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowStatuteModal(false)}
                    className="px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 font-mono text-xs border border-white/10 transition-all cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Download Notification Toast */}
      <AnimatePresence>
        {downloadNotification && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-[#060D1E]/95 border-2 border-emerald-500/70 shadow-[0_10px_35px_rgba(0,0,0,0.8)] backdrop-blur-xl max-w-md flex items-start gap-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0 text-emerald-400 shadow-inner">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="space-y-1 pr-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-emerald-300 uppercase tracking-wider">
                  Compliance Report Downloaded
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300">
                  PDF
                </span>
              </div>
              <p className="text-xs text-gray-200 font-mono line-clamp-1">
                {downloadNotification.fileName}
              </p>
              <div className="flex items-center gap-2 text-[10px] font-mono text-gold-400">
                <span>Audit: {downloadNotification.id}</span>
                <span>•</span>
                <span>{downloadNotification.timestamp}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDownloadNotification(null)}
              className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 ml-auto cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
