import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShieldCheck,
  Landmark,
  Home,
  Building2,
  Hammer,
  TrendingUp,
  Briefcase,
  UserCheck,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Search,
  Layers,
  Award,
  Globe,
  FileText,
  DollarSign,
  Percent,
  Key,
  BadgeCheck,
  X,
  Scale,
  Check,
  Plus
} from "lucide-react";
import goalBusinessCapital from "../assets/images/goal_business_capital_1796864695020.jpg";
import goalCommercialTower from "../assets/images/goal_commercial_tower_1796864694955.jpg";
import goalLuxuryResidence from "../assets/images/goal_luxury_residence_1796864695763.jpg";
import goalInvestorMultifamily from "../assets/images/goal_investor_multifamily_1796864696222.jpg";
import executiveAdvisoryVault from "../assets/images/executive_advisory_vault_1796864697244.jpg";

const CATEGORY_BANNER_IMAGES: Record<string, { src: string; alt: string }> = {
  "cat-01": {
    src: goalLuxuryResidence,
    alt: "Modern luxury residential home illuminated at twilight"
  },
  "cat-03": {
    src: goalCommercialTower,
    alt: "Contemporary glass and limestone commercial architecture at dusk"
  },
  "cat-05": {
    src: goalInvestorMultifamily,
    alt: "Upscale multi-family residential investment property at twilight"
  },
  "cat-07": {
    src: goalBusinessCapital,
    alt: "Private banking executive boardroom at twilight"
  }
};

const BRAND_CREST_URL =
  "/assets/aistudio/938709426_122096595255581230_416705882974628180_n_709ff06a.jpg";

export interface YonasLoanProgramsCatalogProps {
  onAction: (serviceTag: string) => void;
  selectedCompareIds?: string[];
  onToggleCompare?: (programId: string) => void;
}

interface LoanProgramOption {
  id: string;
  name: string;
  description: string;
  extraDescription?: string;
  ctaText: string;
  badge?: string;
}

interface LoanCategoryGroup {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  programs: LoanProgramOption[];
}

interface JourneyProgramCard {
  id: string;
  compareId: string;
  title: string;
  description: string;
  bestFor: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
  badge: string;
}

const JOURNEY_LOAN_PROGRAMS: JourneyProgramCard[] = [
  {
    id: "journey-conventional",
    compareId: "conventional-loan",
    title: "Conventional Loans",
    description: "Traditional financing with competitive rates and flexible terms for qualified borrowers.",
    bestFor: "Buyers with strong credit and steady income",
    highlights: [
      "Down payments as low as 3%",
      "Fixed & adjustable rate options",
      "No upfront mortgage insurance with 20% down"
    ],
    icon: Landmark,
    badge: "Conforming & Flexible"
  },
  {
    id: "journey-fha",
    compareId: "fha-loan",
    title: "FHA Loans",
    description: "Government-backed loans designed to make homeownership accessible with lower barriers to entry.",
    bestFor: "First-time buyers & lower credit scores",
    highlights: [
      "Down payments as low as 3.5%",
      "Credit scores from 580",
      "Gift funds allowed for down payment"
    ],
    icon: Home,
    badge: "Government Insured"
  },
  {
    id: "journey-va",
    compareId: "va-loan",
    title: "VA Loans",
    description: "Exclusive benefits for our nation's veterans, active duty service members, and eligible spouses.",
    bestFor: "Veterans & active military personnel",
    highlights: [
      "Zero down payment required",
      "No private mortgage insurance",
      "Competitive interest rates"
    ],
    icon: ShieldCheck,
    badge: "U.S. Veterans Benefit"
  },
  {
    id: "journey-jumbo",
    compareId: "jumbo-loan",
    title: "Jumbo Loans",
    description: "Financing for luxury properties and high-value homes that exceed conventional loan limits.",
    bestFor: "Buyers of high-value properties",
    highlights: [
      "Loan amounts above conforming limits",
      "Competitive jumbo rates",
      "Primary, secondary & investment"
    ],
    icon: Award,
    badge: "High-Value & Luxury"
  },
  {
    id: "journey-usda",
    compareId: "usda-loan",
    title: "USDA Loans",
    description: "Zero-down financing for eligible properties in qualifying rural and suburban areas.",
    bestFor: "Buyers in rural & suburban areas",
    highlights: [
      "No down payment required",
      "Below-market interest rates",
      "Reduced mortgage insurance"
    ],
    icon: Globe,
    badge: "100% Rural/Suburban"
  },
  {
    id: "journey-refinancing",
    compareId: "conventional-loan",
    title: "Refinancing",
    description: "Lower your rate, shorten your term, or tap into your home's equity with a refinance.",
    bestFor: "Existing homeowners looking to save",
    highlights: [
      "Rate & term refinance",
      "Cash-out refinance",
      "Streamline options available"
    ],
    icon: Percent,
    badge: "Equity & Rate Optimization"
  },
  {
    id: "journey-first-time",
    compareId: "fha-loan",
    title: "First-Time Buyer",
    description: "Special programs and assistance designed to help first-time homebuyers achieve their dream.",
    bestFor: "Those purchasing their first home",
    highlights: [
      "Down payment assistance programs",
      "Homebuyer education resources",
      "Flexible qualification criteria"
    ],
    icon: Key,
    badge: "Homeownership Access"
  },
  {
    id: "journey-investment",
    compareId: "dscr-loan",
    title: "Investment Property",
    description: "Build your real estate portfolio with financing tailored for investment properties.",
    bestFor: "Real estate investors & landlords",
    highlights: [
      "Multi-unit property financing",
      "DSCR loan options",
      "Portfolio lending available"
    ],
    icon: Building2,
    badge: "Real Estate Portfolio"
  }
];

const LOAN_CATEGORIES: LoanCategoryGroup[] = [
  {
    id: "cat-01",
    code: "01",
    title: "01 — GOVERNMENT-BACKED & CONVENTIONAL MORTGAGES",
    subtitle: "A range of financing options, including popular government-backed programs and conventional loans.",
    icon: ShieldCheck,
    accentColor: "from-gold-400 to-amber-500",
    programs: [
      {
        id: "va-loan",
        name: "VA",
        badge: "U.S. Dept. of Veterans Affairs",
        description:
          "A VA loan is a mortgage loan in the United States guaranteed by the U.S. Department of Veterans Affairs (VA). The loan may be issued by qualified lenders. The VA loan was designed to offer long-term financing to eligible American veterans or their qualifying surviving spouses.",
        ctaText: "Get my free VA loan quote →"
      },
      {
        id: "fha-loan",
        name: "FHA",
        badge: "Federal Housing Administration",
        description:
          "An FHA loan is a mortgage loan insured by the Federal Housing Administration (FHA). The federal government insures loans for FHA-approved lenders to reduce their risk of loss if a borrower defaults on mortgage payments.",
        extraDescription:
          "The FHA program was created in response to the foreclosures and defaults of the 1930s to provide mortgage lenders with adequate insurance and help stimulate the housing market by making loans accessible and affordable.",
        ctaText: "Get my free FHA loan quote →"
      },
      {
        id: "usda-loan",
        name: "USDA",
        badge: "Rural & Suburban 0% Down",
        description:
          "The United States Department of Agriculture (USDA) gives eligible borrowers the opportunity to own a home in qualifying rural and suburban areas. Benefits may include flexible credit underwriting requirements and no down payment required.",
        ctaText: "Check if I qualify for a USDA loan →"
      },
      {
        id: "conventional-loan",
        name: "Conventional",
        badge: "Standard & Conforming",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a conventional loan fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      }
    ]
  },
  {
    id: "cat-03",
    code: "03",
    title: "03 — CONSTRUCTION & HOME RENOVATION",
    subtitle: "Financing options for building a new home or updating an existing one.",
    icon: Hammer,
    accentColor: "from-amber-400 to-orange-500",
    programs: [
      {
        id: "construction-loan",
        name: "Construction",
        badge: "Ground-Up Build",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a construction loan fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "one-time-close-construction",
        name: "One-Time Close Construction",
        badge: "Single-Closing Convenience",
        description:
          "YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT offers One-Time Close Construction loans.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "renovation-loan",
        name: "Renovation",
        badge: "Property Modernization",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a renovation loan fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "fha-203k-loan",
        name: "FHA 203(k)",
        badge: "Purchase + Rehab Combined",
        description:
          "An FHA 203(k) loan is backed by the federal government and available to eligible buyers who want to renovate a home. It allows the borrower to finance the home purchase and qualifying renovations through one loan.",
        ctaText: "Get my free 203(k) loan quote →"
      }
    ]
  },
  {
    id: "cat-05",
    code: "05",
    title: "05 — INVESTMENT & BUSINESS FINANCING",
    subtitle: "Financing solutions for real estate investors and business needs.",
    icon: Building2,
    accentColor: "from-emerald-400 to-teal-500",
    programs: [
      {
        id: "investor-no-doc",
        name: "Investor",
        badge: "NO DOC Investor Program",
        description:
          "YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT offers NO DOC programs for investors.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "fix-and-flip",
        name: "Fix-and-Flip",
        badge: "Rapid Acquisition & Rehab",
        description:
          "YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT offers Hard Money and Fix-and-Flip programs.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "hard-money",
        name: "Hard Money",
        badge: "Asset-Backed Bridge",
        description:
          "YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT offers Hard Money and Fix-and-Flip programs.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "dscr-loan",
        name: "DSCR",
        badge: "Cash-Flow Underwriting",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a DSCR loan fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "close-in-llc",
        name: "Close in LLC",
        badge: "Corporate Entity Vesting",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether closing in an LLC fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "cross-collateral",
        name: "Cross-Collateral",
        badge: "Multi-Property Equity Leverage",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a cross-collateral loan fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "sba-loan",
        name: "SBA",
        badge: "Commercial Enterprise Growth",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether an SBA loan fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      }
    ]
  },
  {
    id: "cat-07",
    code: "07",
    title: "07 — FLEXIBLE QUALIFICATION & SPECIALIZED BORROWERS",
    subtitle: "Loan options designed for unique income situations, credit profiles, or borrower needs.",
    icon: UserCheck,
    accentColor: "from-cyan-400 to-blue-500",
    programs: [
      {
        id: "non-qm",
        name: "Non-QM",
        badge: "Alternative Qualification",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a Non-QM loan fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "self-employed",
        name: "Self-Employed",
        badge: "Entrepreneur & 1099",
        description:
          "YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT offers Bank Statement programs for self-employed borrowers.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "bank-statement",
        name: "Bank Statement",
        badge: "12-24 Mo. Deposit Analysis",
        description:
          "YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT offers Bank Statement programs for self-employed borrowers.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "asset-depletion",
        name: "Asset Depletion",
        badge: "Liquid Net-Worth Qualification",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether an asset depletion loan fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "stated-income",
        name: "Stated Income",
        badge: "Flexible Income Verification",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a stated income loan fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "no-income",
        name: "No Income",
        badge: "Equity & Asset Driven",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a no-income program fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "no-ratio",
        name: "No Ratio",
        badge: "Zero DTI Calculation",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a no-ratio loan fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "verified-employment",
        name: "Verified Employment",
        badge: "VOE Only Program",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a verified employment program fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "no-fico",
        name: "No FICO",
        badge: "Non-Traditional Credit",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a no-FICO program fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "itin-loan",
        name: "ITIN",
        badge: "ITIN Taxpayer Financing",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether an ITIN loan fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "foreign-national",
        name: "Foreign National",
        badge: "International Investor",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a foreign national loan fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      },
      {
        id: "bankruptcy-foreclosure",
        name: "Bankruptcy & Foreclosure",
        badge: "Fresh Start Credit Recovery",
        description:
          "Ask a YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT loan officer whether a loan after bankruptcy or foreclosure fits your goals and how it compares with your other options.",
        ctaText: "Talk to a Loan Officer →"
      }
    ]
  }
];

export default function YonasLoanProgramsCatalog({
  onAction,
  selectedCompareIds = [],
  onToggleCompare
}: YonasLoanProgramsCatalogProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredCategories = LOAN_CATEGORIES.map((cat) => {
    if (selectedCategoryId !== "all" && cat.id !== selectedCategoryId) {
      return { ...cat, programs: [] };
    }
    if (!searchQuery.trim()) {
      return cat;
    }
    const q = searchQuery.toLowerCase().trim();
    const matched = cat.programs.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.extraDescription && p.extraDescription.toLowerCase().includes(q)) ||
        (p.badge && p.badge.toLowerCase().includes(q))
    );
    return { ...cat, programs: matched };
  }).filter((cat) => cat.programs.length > 0);

  const totalProgramsCount = LOAN_CATEGORIES.reduce((acc, c) => acc + c.programs.length, 0);

  return (
    <div id="yonas-all-loan-categories" className="space-y-20">
      {/* ================================================================= */}
      {/* MASTER BANNER: YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT (300+ LENDERS) */}
      {/* ================================================================= */}
      <div className="rounded-3xl bg-gradient-to-b from-[#0C1738] via-[#070E24] to-[#040814] border-2 border-gold-400/50 p-6 sm:p-10 lg:p-12 shadow-[0_0_70px_rgba(212,175,55,0.18)] relative overflow-hidden">
        {/* Ambient Decorative Glows */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold-500/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#D4AF37_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-[0.04] pointer-events-none" />

        {/* Top Institutional Header */}
        <div className="relative z-10 text-center max-w-4xl mx-auto space-y-5 border-b border-white/10 pb-8">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-400/50 text-gold-300 text-xs font-mono uppercase tracking-widest font-bold shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT</span>
            <span className="text-gold-400">•</span>
            <span className="text-emerald-300">NMLS ID: 2643979</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-[1.15]">
            YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT:{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-gold-300 to-amber-400 block sm:inline mt-1 sm:mt-0">
              WE FINANCE WITH OVER 300 LENDERS AND ALL LOAN OPTIONS
            </span>
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-gray-200 font-light leading-relaxed max-w-3xl mx-auto">
            Explore our full range of loan programs. Review each category and its options to find what may be a fit for your needs.
          </p>

          {/* Key Institutional Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 max-w-3xl mx-auto">
            <div className="p-3 rounded-xl bg-black/50 border border-gold-400/30 text-center">
              <div className="text-xl sm:text-2xl font-serif font-bold text-gold-300">300+</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-gray-300">Wholesale Lenders</div>
            </div>
            <div className="p-3 rounded-xl bg-black/50 border border-gold-400/30 text-center">
              <div className="text-xl sm:text-2xl font-serif font-bold text-white">{totalProgramsCount}+</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-gray-300">Specialized Programs</div>
            </div>
            <div className="p-3 rounded-xl bg-black/50 border border-gold-400/30 text-center">
              <div className="text-xl sm:text-2xl font-serif font-bold text-emerald-400">4 Core</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-gray-300">Lending Categories</div>
            </div>
            <div className="p-3 rounded-xl bg-black/50 border border-gold-400/30 text-center">
              <div className="text-xl sm:text-2xl font-serif font-bold text-amber-300">All Options</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-gray-300">Custom Underwriting</div>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* PART 1: A LOAN FOR EVERY JOURNEY — OUR LOAN PROGRAMS (8 FEATURED) */}
        {/* ================================================================= */}
        <div className="relative z-10 pt-10 space-y-8 border-b border-white/10 pb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-gold-400 uppercase tracking-widest font-bold">
                <Layers className="w-4 h-4 text-gold-400" />
                <span>A Loan For Every Journey</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif text-white font-semibold">
                Our Loan Programs
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 max-w-2xl font-light">
                With a wide variety of options, we'll find the perfect fit for your financial goals and lifestyle.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              <a
                href="#compare-loan-programs"
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-gold-500/20 text-gold-300 border border-gold-400/40 font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer"
              >
                <Scale className="w-4 h-4 text-gold-400" />
                <span>
                  Compare Programs{" "}
                  {selectedCompareIds.length > 0 ? `(${selectedCompareIds.length})` : ""}
                </span>
              </a>

              <button
                type="button"
                onClick={() => onAction("YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT - Full Loan Options Inquiry")}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-gold-500/20 flex items-center gap-2 cursor-pointer"
              >
                <span>Compare All 300+ Lenders</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 8 Journey Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {JOURNEY_LOAN_PROGRAMS.map((program) => {
              const Icon = program.icon;
              const isComparing = selectedCompareIds.includes(program.compareId);
              return (
                <div
                  key={program.id}
                  className={`p-5 rounded-2xl bg-gradient-to-b from-white/[0.05] via-[#060C1E] to-[#030611] border transition-all duration-300 flex flex-col justify-between group shadow-xl hover:shadow-[0_10px_30px_rgba(212,175,55,0.15)] interactive-card-hover ${
                    isComparing
                      ? "border-gold-400/75 shadow-[0_0_25px_rgba(212,175,55,0.18)]"
                      : "border-white/10 hover:border-gold-400/60"
                  }`}
                >
                  <div className="space-y-4">
                    {/* Top Icon & Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-400/30 flex items-center justify-center text-gold-300 group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-gold-300 uppercase tracking-wider">
                        {program.badge}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h4 className="text-lg font-serif font-bold text-white group-hover:text-gold-300 transition-colors">
                        {program.title}
                      </h4>
                      <p className="text-xs text-gray-300 mt-1.5 leading-relaxed font-light">
                        {program.description}
                      </p>
                    </div>

                    {/* Best For Callout Box */}
                    <div className="p-3 rounded-xl bg-gold-500/10 border border-gold-400/25 space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400 font-bold block">
                        Best For
                      </span>
                      <p className="text-xs font-semibold text-white leading-snug">
                        {program.bestFor}
                      </p>
                    </div>

                    {/* Program Bullet Highlights */}
                    <ul className="space-y-2 pt-1">
                      {program.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Footer Action */}
                  <div className="pt-4 mt-5 border-t border-white/10 space-y-2">
                    <button
                      type="button"
                      onClick={() =>
                        onAction(`YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT - ${program.title} Inquiry`)
                      }
                      className="w-full py-2.5 px-3 rounded-xl bg-white/5 hover:bg-gold-500 text-gold-300 hover:text-navy-950 border border-gold-400/30 hover:border-gold-400 font-mono text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Explore {program.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    {onToggleCompare && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onToggleCompare(program.compareId)}
                          className={`flex-1 py-1.5 px-2.5 rounded-lg font-mono text-[10px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer border ${
                            isComparing
                              ? "bg-gold-500 text-navy-950 border-gold-300"
                              : "bg-black/40 hover:bg-white/10 text-gray-300 hover:text-gold-300 border-white/10"
                          }`}
                        >
                          {isComparing ? (
                            <>
                              <Check className="w-3 h-3 stroke-[2.5]" />
                              <span>Selected for Comparison</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3 h-3 text-gold-400" />
                              <span>Add to Compare Matrix</span>
                            </>
                          )}
                        </button>
                        {isComparing && (
                          <a
                            href="#compare-loan-programs"
                            className="py-1.5 px-2 rounded-lg bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-mono text-[10px] font-bold"
                          >
                            View ↓
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================================================================= */}
        {/* PART 2: ALL CATEGORIES DIRECTORY (01, 03, 05, 07) */}
        {/* ================================================================= */}
        <div className="relative z-10 pt-10 space-y-8">
          {/* Category Filter & Search Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-black/50 p-4 rounded-2xl border border-white/10">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategoryId("all")}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                  selectedCategoryId === "all"
                    ? "bg-gradient-to-r from-gold-500 to-amber-500 text-navy-950 font-bold shadow-md shadow-gold-500/20"
                    : "bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10"
                }`}
              >
                All Categories ({totalProgramsCount})
              </button>
              {LOAN_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategoryId(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                    selectedCategoryId === cat.id
                      ? "bg-gradient-to-r from-gold-500 to-amber-500 text-navy-950 font-bold shadow-md shadow-gold-500/20"
                      : "bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10"
                  }`}
                >
                  <span className="font-extrabold">{cat.code}</span>
                  <span className="hidden sm:inline">—</span>
                  <span className="truncate max-w-[180px] sm:max-w-none">
                    {cat.title.replace(/^\d+\s*—\s*/, "")}
                  </span>
                </button>
              ))}
            </div>

            {/* Quick Program Search Box */}
            <div className="relative min-w-[240px] sm:min-w-[280px]">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter programs (e.g. VA, DSCR, 203k, ITIN)..."
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#040814] border border-white/15 focus:border-gold-400 text-xs text-white placeholder-gray-500 focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Categories & Loan Programs List */}
          {filteredCategories.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-black/40 border border-white/10 space-y-3">
              <p className="text-sm text-gray-300 font-mono">
                No loan programs matched "{searchQuery}".
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategoryId("all");
                }}
                className="px-4 py-2 rounded-lg bg-gold-500 text-navy-950 font-mono text-xs font-bold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-12">
              {filteredCategories.map((category) => {
                const CatIcon = category.icon;
                return (
                  <div
                    key={category.id}
                    className="rounded-2xl bg-[#071226]/90 border border-white/10 overflow-hidden shadow-xl"
                  >
                    {/* Bespoke Twilight Architectural Category Header Banner */}
                    <div className="relative min-h-[168px] sm:min-h-[188px] border-b border-white/10 overflow-hidden bg-gradient-to-br from-[#0B1A36] to-[#040813]">
                      {CATEGORY_BANNER_IMAGES[category.id] && (
                        <img
                          src={CATEGORY_BANNER_IMAGES[category.id].src}
                          alt={CATEGORY_BANNER_IMAGES[category.id].alt}
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-r from-[#050C1D]/96 via-[#050C1D]/82 to-[#050C1D]/45" />
                      <div className="relative z-10 p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4 h-full">
                        <div className="flex items-start sm:items-center gap-4 max-w-3xl">
                          <div
                            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.accentColor} flex items-center justify-center text-navy-950 font-bold shrink-0 shadow-lg`}
                          >
                            <CatIcon className="w-6 h-6" />
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-gold-300">
                              <span className="font-semibold">Category {category.code}</span>
                              <span className="text-white/30" aria-hidden="true">·</span>
                              <span className="text-gray-300 tabular-nums">
                                {category.programs.length} Available Programs
                              </span>
                            </div>
                            <h3 className="text-2xl sm:text-3xl font-serif font-semibold text-white tracking-wide mt-1">
                              {category.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-200 mt-1 leading-relaxed">
                              {category.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 text-xs font-mono text-gold-200">
                          300+ Wholesale Lenders
                        </div>
                      </div>
                    </div>

                    <div className="p-5 sm:p-8">

                    {/* Programs Grid inside Category */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {category.programs.map((prog) => {
                        const isComparing = selectedCompareIds.includes(prog.id);
                        return (
                          <div
                            key={prog.id}
                            className={`p-5 rounded-xl bg-gradient-to-b from-[#09132C] to-[#040917] border transition-all flex flex-col justify-between group shadow-md hover:shadow-xl ${
                              isComparing
                                ? "border-gold-400/70 shadow-[0_0_25px_rgba(212,175,55,0.15)]"
                                : "border-white/10 hover:border-gold-400/50"
                            }`}
                          >
                            <div className="space-y-3">
                              <div className="flex items-start justify-between gap-2">
                                <h4 className="text-base sm:text-lg font-serif font-bold text-white group-hover:text-gold-300 transition-colors">
                                  {prog.name}
                                </h4>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  {prog.badge && (
                                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-gold-300 shrink-0">
                                      {prog.badge}
                                    </span>
                                  )}
                                  {onToggleCompare && (
                                    <button
                                      type="button"
                                      onClick={() => onToggleCompare(prog.id)}
                                      title={
                                        isComparing
                                          ? "Remove from side-by-side comparison"
                                          : "Add to side-by-side comparison"
                                      }
                                      className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all flex items-center gap-1 cursor-pointer ${
                                        isComparing
                                          ? "bg-gold-500 text-navy-950 border border-gold-300 shadow"
                                          : "bg-white/5 hover:bg-gold-500/20 text-gray-300 hover:text-gold-300 border border-white/15 hover:border-gold-400/40"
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

                              <p className="text-xs text-gray-300 leading-relaxed font-light">
                                {prog.description}
                              </p>

                              {prog.extraDescription && (
                                <p className="text-xs text-gray-400 leading-relaxed font-light pt-2 border-t border-white/5">
                                  {prog.extraDescription}
                                </p>
                              )}
                            </div>

                            <div className="pt-4 mt-4 border-t border-white/10 flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  onAction(
                                    `YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT — ${prog.name} (${category.title})`
                                  )
                                }
                                className="flex-1 py-2.5 px-3.5 rounded-lg bg-gold-500/15 hover:bg-gold-500 text-gold-300 hover:text-navy-950 border border-gold-400/40 hover:border-gold-400 font-mono text-xs font-bold transition-all flex items-center justify-between gap-2 cursor-pointer group/btn"
                              >
                                <span className="truncate">{prog.ctaText.replace(/\s*→$/, "")}</span>
                                <span className="font-sans text-sm group-hover/btn:translate-x-1 transition-transform shrink-0">
                                  →
                                </span>
                              </button>
                              {isComparing && (
                                <a
                                  href="#compare-loan-programs"
                                  className="px-2.5 py-2.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 font-mono text-[10px] font-bold shrink-0 transition-all"
                                  title="Jump to Side-by-Side Comparison Matrix"
                                >
                                  Matrix ↓
                                </a>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom Executive Advisory Spotlight CTA Bar */}
        <div className="relative z-10 mt-12 rounded-2xl overflow-hidden border border-gold-400/35 shadow-2xl bg-[#071226]">
          <img
            src={executiveAdvisoryVault}
            alt="Yonas Capital executive advisory suite"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040916]/95 via-[#071226]/85 to-[#040916]/75" />
          <div className="relative z-10 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
              <img
                src={BRAND_CREST_URL}
                alt="Yonas Capital crest"
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-full object-cover border border-gold-400/50 shadow-lg shrink-0"
              />
              <div className="space-y-1">
                <div className="text-xs font-mono text-gold-300 tracking-wide">
                  Yonas Global Lending and Capital Management · NMLS ID: 2643979
                </div>
                <h4 className="text-xl sm:text-2xl font-serif text-white font-semibold">
                  Not sure which of our 300+ wholesale lender programs fits your scenario?
                </h4>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-2xl">
                  Speak directly with a licensed loan officer to compare rates, underwriting guidelines, and custom loan options tailored to your goals.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onAction("YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT - Speak With a Loan Officer (300+ Lenders)")
              }
              className="px-6 py-3.5 rounded-lg bg-gradient-to-r from-gold-400 via-gold-500 to-amber-600 hover:from-gold-300 hover:to-amber-500 text-navy-950 font-semibold text-xs tracking-wide transition-transform duration-200 hover:-translate-y-0.5 shadow-xl shadow-gold-500/20 shrink-0 whitespace-nowrap cursor-pointer"
            >
              Talk to a Loan Officer →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
