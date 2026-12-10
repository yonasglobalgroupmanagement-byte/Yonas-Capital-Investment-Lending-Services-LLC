import { Subsidiary, ServiceDetail, OfficeLocation, WhyReason, BusinessArchetype } from "./types";

export const SUBSIDIARIES: Subsidiary[] = [
  {
    id: "management",
    name: "Yonas Management Inc.",
    tagline: "Enterprise Excellence & Dealership Optimization",
    focus: [
      "Dealership operations",
      "Enterprise management",
      "Vendor coordination",
      "Onboarding systems",
      "Workflow improvement",
      "Administrative management"
    ],
    description: "Yonas Management Inc. provides operational support for dealerships and businesses by improving systems, vendor relationships, onboarding processes, compliance-conscious workflows, and day-to-day administrative structure.",
    accentColor: "gold",
    iconName: "Briefcase"
  },
  {
    id: "enterprise",
    name: "Yonas Enterprise LLC",
    tagline: "Commercial Capital Strategy & Growth Planning",
    focus: [
      "Commercial capital strategy",
      "Commercial lending",
      "Investment coordination",
      "Finance flow planning",
      "Growth-focused development"
    ],
    description: "Yonas Enterprise LLC supports commercial funding strategy, capital movement, business expansion planning, investment coordination, and structured financial growth.",
    accentColor: "blue",
    iconName: "TrendingUp"
  },
  {
    id: "analytics",
    name: "YonaAnalytica Inc.",
    tagline: "Advanced AI Performance Models & Predictors",
    focus: [
      "AI performance reporting",
      "Trend analysis & forecasting",
      "Profit & loss insights",
      "Opportunity tracking",
      "Data-driven recommendations"
    ],
    description: "YonaAnalytica Inc. delivers intelligent business reporting powered by advanced AI insights, helping companies identify trends, understand profit and loss performance, uncover opportunities, and make smarter data-driven decisions.",
    accentColor: "blue",
    iconName: "Cpu"
  },
  {
    id: "lending",
    name: "Yonas Capital Investment & Lending Services LLC",
    tagline: "Licensed Independent Mortgage Lending Officer (NMLS ID: 2643979) • Negotiating Rates With Multiple Banking Partners • Capital Allocation • Borrower Readiness • Capital Planning • Lending Coordination",
    focus: [
      "Licensed Independent MLO (NMLS ID: 2643979)",
      "Rate negotiation with multiple wholesale banking partners",
      "Borrower readiness & financial packaging",
      "Conventional, FHA, VA, USDA & Jumbo loans",
      "Commercial real estate & business growth lines",
      "Residential mortgages, HELOCs & HELOANs",
      "DSCR portfolio loans & construction bridges"
    ],
    description: "Yonas is a licensed Independent Mortgage Lending Officer (NMLS ID: 2643979) operating with multiple wholesale banking partners to negotiate competitive rates and loan terms. Yonas Capital Investment & Lending Services LLC provides borrower readiness, financing guidance, capital planning, and residential/commercial lending coordination under strategic coordination by Yonas Global Group LLC.",
    accentColor: "gold",
    iconName: "Coins"
  },
  {
    id: "branding",
    name: "Yonas Brand Management Services Inc.",
    tagline: "Digital Prestige & Audience Growth Frameworks",
    focus: [
      "Brand strategy",
      "Marketing systems",
      "Customer experience",
      "Reputation growth",
      "Professional digital presence"
    ],
    description: "Yonas Brand Management Services Inc. helps businesses develop a stronger market identity through brand strategy, digital presence, marketing systems, reputation management, customer experience improvement, and growth-focused visibility.",
    accentColor: "gold",
    iconName: "ShieldCheck"
  }
];

export const SERVICES: ServiceDetail[] = [
  {
    title: "Dealership Operations Management",
    description: "Complete logistical workflows, dealer registry structures, compliance audits, and administrative frameworks centered on operational velocity.",
    category: "management",
    tags: ["Onboarding", "Vendor Sync", "Workflows"]
  },
  {
    title: "Enterprise Strategy Consulting",
    description: "Corporate system streamlining to boost inter-agency efficiency, eradicate operational friction, and secure business longevity.",
    category: "management",
    tags: ["Compliance", "Administration", "Scale"]
  },
  {
    title: "Commercial Capital Strategy",
    description: "Navigating high-limit commercial capital requests, asset refinancing, and structural capital development layouts for business expansion.",
    category: "enterprise",
    tags: ["Funding Strategy", "Investment Sync", "Equity"]
  },
  {
    title: "Financing Readiness Consultation & Packaging",
    description: "Organize financial records, profit-and-loss reports, and supporting documents into a clear, audit-grade presentation that underwriter desks can review immediately.",
    category: "lending",
    tags: ["Borrower Readiness", "Document Packaging", "Financial Review"]
  },
  {
    title: "Capital Planning & Debt Structuring",
    description: "Clarify capital needs and define loan sizing to fit business obligations, equipment financing, inventory, or operational reserves while stress-testing repayment.",
    category: "lending",
    tags: ["Capital Planning", "Debt Sizing", "Cash Flow Stress Test"]
  },
  {
    title: "Commercial Property & Construction Preparation",
    description: "Organize financing requests for commercial real estate acquisitions, construction projects, and investment properties with clear use-of-funds documentation.",
    category: "lending",
    tags: ["Commercial RE", "Construction Bridge", "Project Packaging"]
  },
  {
    title: "DSCR Investment Portfolio Coordination",
    description: "Debt Service Coverage Ratio (DSCR) loan packaging for residential rental portfolios, multi-family units, and short-term debt consolidation.",
    category: "lending",
    tags: ["DSCR Portfolios", "Rent-to-Debt", "Real Estate Investor"]
  },
  {
    title: "Residential Mortgages, HELOCs & HELOANs",
    description: "Authorized preparation and coordination for property purchases, Home Equity Lines of Credit (HELOCs), and fixed-rate home equity loans.",
    category: "lending",
    tags: ["HELOC", "HELOAN", "Residential Inquiries"]
  },
  {
    title: "Sovereign Brand Identity",
    description: "Positioning brands in elite industry tiers using meticulously calculated identity frameworks, core keynotes, and design systems.",
    category: "branding",
    tags: ["Brand Architecture", "Positioning", "Identity"]
  },
  {
    title: "High-Velocity Digital Marketing",
    description: "End-to-end client accusation pipelines, custom system automated integrations, and hyper-targeted organic prestige builders.",
    category: "branding",
    tags: ["Marketing Tech", "Web Presence", "Audience"]
  },
  {
    title: "AI-Powered Performance Auditing",
    description: "Deep analytics tracking, revenue/COGS flow calculations, and strategic performance reviews powered by custom model templates.",
    category: "analytics",
    tags: ["Neural Models", "Reporting", "P&L Analysis"]
  },
  {
    title: "Trend Forecasting & Diagnostics",
    description: "Leveraging diagnostic AI model indicators to trace macroeconomic signals and identify potential high-yield market entry corridors.",
    category: "analytics",
    tags: ["Predictive Analytics", "Market Trends", "Insights"]
  }
];

export const WHY_YONAS: WhyReason[] = [
  {
    title: "Strategic Umbrella Protection",
    description: "Multi-level corporate safety blocks separating risk, maximizing operational tax synergy, and boosting enterprise capital valuation.",
    metric: "100%"
  },
  {
    title: "Multi-Industry Cohesion",
    description: "Connecting operational management, financial liquidity lending, global brand prestige, and real-time intelligence into a self-reinforcing flywheel.",
    metric: "Unified"
  },
  {
    title: "Deep Lending Mechanics",
    description: "Profound expertise in complex loan configurations—from standard commercial pipelines to bespoke DSCR and construction bridges.",
    metric: "$$$"
  },
  {
    title: "Dealership & Vendor Knowledge",
    description: "First-hand specialized background in automotive dealership systems, vendor negotiations, and commercial administrative workflows.",
    metric: "Elite"
  },
  {
    title: "Brand Authority Modeling",
    description: "Our services transcend simple advertising, creating high-trust psychological equity frames and premium corporate reputations.",
    metric: "Top Tier"
  },
  {
    title: "Advanced AI Performance Tracking",
    description: "Through YonaAnalytica Inc., we use advanced natural-language and predictive reasoning to isolate profit leaks and forecast growth triggers.",
    metric: "AI-Native"
  }
];

export const LOCATIONS: OfficeLocation[] = [
  {
    city: "Los Angeles",
    stateCountry: "California, USA",
    coords: { x: 22, y: 40 },
    address: "Century City Financial Plaza, Suite 1900, Los Angeles, CA",
    timezone: "Pacific Standard (PST / UTC-8)"
  },
  {
    city: "Denver",
    stateCountry: "Colorado, USA",
    coords: { x: 28, y: 38 },
    address: "Tower 17 Skyline Parkway, Denver, CO",
    timezone: "Mountain Standard (MST / UTC-7)"
  },
  {
    city: "Houston",
    stateCountry: "Texas, USA",
    coords: { x: 32, y: 46 },
    address: "Republic Center Tower, Houston, TX",
    timezone: "Central Standard (CST / UTC-6)"
  },
  {
    city: "Atlanta",
    stateCountry: "Georgia, USA",
    coords: { x: 37, y: 43 },
    address: "Peachtree Plaza Heights, Atlanta, GA",
    timezone: "Eastern Standard (EST / UTC-5)"
  },
  {
    city: "Washington, DC",
    stateCountry: "District of Columbia, USA",
    coords: { x: 41, y: 39 },
    address: "Constitution Avenue Executive Center, Washington, DC",
    timezone: "Eastern Standard (EST / UTC-5)"
  },
  {
    city: "Addis Ababa",
    stateCountry: "Ethiopia",
    coords: { x: 64, y: 58 },
    address: "Bole Road Business Complex, Addis Ababa",
    timezone: "East Africa Time (EAT / UTC+3)"
  }
];

export const ARCHETYPES: BusinessArchetype[] = [
  {
    name: "Prestige Automotive Group",
    industry: "Automotive Dealership & Logistics",
    revenue: "$12M - $18M",
    cogs: "$9.5M (High inventory & vendor overhead)",
    challenge: "Complex vendor mechanics, slow inventory onboarding, flat local presence.",
    goal: "Automate administrative workflows and leverage cash reserves for site expansion."
  },
  {
    name: "Apex Properties & Estates",
    industry: "Real Estate Development & Holdings",
    revenue: "$5M - $8M",
    cogs: "$3.2M (Construction and financing debt service)",
    challenge: "Traditional banks limiting debt ratios; need fast liquidity via equity or DSCR to capture land.",
    goal: "Deploy custom lending bridges (DSCR / HELOC) and modernize investor pitch assets."
  },
  {
    name: "Vanguard Tech Ventures",
    industry: "B2B Software & Consulting",
    revenue: "$2.5M - $4M",
    cogs: "$700K (Server architecture & specialized staff)",
    challenge: "Volatile customer acquisition rates, high churn, and lack of systemic trend insight reporting.",
    goal: "Implement AI-guided performance reporting and reboot premium brand-tier positioning."
  }
];
