import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, animate } from "motion/react";
import { 
  TrendingUp, 
  Coins, 
  Layers, 
  Activity, 
  ArrowUpRight, 
  CheckCircle2, 
  Sparkles, 
  Sliders, 
  ShieldAlert,
  Info,
  Calendar,
  Landmark,
  PiggyBank,
  ArrowRight,
  ShieldCheck,
  Scale,
  Building2,
  Zap,
  X
} from "lucide-react";
import ExecutiveInquiryAccordion from "./ExecutiveInquiryAccordion";
import StepProgressIndicator, { StepItem } from "./StepProgressIndicator";
import SuccessMetricsSection, { SuccessMetricKPI } from "./SuccessMetricsSection";
import ComplianceRegulatorySection, { RegulatoryStandardItem } from "./ComplianceRegulatorySection";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from "recharts";

// Strategic Focus Areas Data matching provided user content exactly
const ENTERPRISE_FOCUS_AREAS = [
  {
    id: "capital-strategy",
    title: "Commercial Capital Strategy",
    icon: TrendingUp,
    tagline: "Structured Capital Allocation vs. Arbitrary Borrowing",
    quote: "A strong commercial capital strategy allows a business to avoid random borrowing and instead use funding as a tool for structured growth.",
    description: "Yonas Enterprise LLC helps businesses create a clear capital strategy by reviewing their funding needs, business goals, revenue position, debt structure, available collateral, and growth plans. We assist clients in understanding what type of capital best fits their business, whether the goal is expansion, equipment acquisition, inventory growth, real estate investment, operational reserves, refinancing, or working capital improvement.",
    results: "Yonas Enterprise LLC has helped enterprise clients identify the right funding direction based on their financial position and long-term goals. By organizing financial documents, reviewing funding readiness, coordinating lender expectations, and aligning capital needs with available lending products, our clients have been able to better position themselves for funding approvals, credit allocations, and improved working capital access.",
    metricLabel: "Capital Readiness Score",
    metricValue: "Grade A Optimized",
    badge: "Capital Mapping"
  },
  {
    id: "commercial-lending",
    title: "Commercial Lending",
    icon: Coins,
    tagline: "Strengthening Borrower presentation for High-Limit Credit",
    quote: "Commercial lending support focuses on helping clients understand lender requirements, prepare documentation, and structure funding requests.",
    description: "Yonas Enterprise LLC supports clients seeking commercial lending solutions for business expansion, real estate acquisition, equipment financing, construction financing, inventory needs, debt consolidation, operational reserves, and growth-related capital requirements.",
    results: "Yonas Enterprise LLC has helped enterprise clients access funding capital by preparing stronger lending packages, improving borrower presentation, organizing financial documentation, and identifying lending pathways that match the client’s business model. This support has helped clients pursue credit lines, term financing, working capital facilities, commercial real estate funding, and business growth capital with greater confidence and organization.",
    metricLabel: "Lender Package Match",
    metricValue: "98% Precision",
    badge: "Debt Structuring"
  },
  {
    id: "investment-coordination",
    title: "Investment Coordination",
    icon: Layers,
    tagline: "Sovereign Asset Planning & Deal Room Preparation",
    quote: "Move more strategically when evaluating investment opportunities and seeking capital support for expansion or acquisition goals.",
    description: "Yonas Enterprise LLC assists with investment coordination by helping clients evaluate capital deployment opportunities, organize investor-facing information, support financial planning discussions, and coordinate strategic investment activity. This may include business acquisition planning, real estate investment coordination, commercial asset planning, private capital discussions, joint venture preparation, and investment-backed expansion strategies.",
    results: "Yonas Enterprise LLC has helped clients coordinate investment opportunities by improving financial presentation, organizing deal information, reviewing capital requirements, and supporting communication between stakeholders, lenders, investors, and business operators. This has helped clients move strategically when evaluating investment opportunities and seeking capital support.",
    metricLabel: "Deal Readiness Time",
    metricValue: "-40% Compression",
    badge: "Stakeholder Alignment"
  },
  {
    id: "finance-flow",
    title: "Finance Flow Planning",
    icon: Activity,
    tagline: "Optimizing the Movement of Money & Preserving Reserves",
    quote: "Our service helps clients create better visibility over cash flow, debt obligations, funding timelines, and operational capital needs.",
    description: "Yonas Enterprise LLC helps clients understand and improve the movement of money within their business. Finance flow planning focuses on how capital enters the business, how it is allocated, how expenses are managed, how debt is structured, and how working capital is preserved for growth. This service helps clients create better visibility over cash flow, debt obligations, funding timelines, revenue cycles, lender payments, investment commitments, and operational capital needs.",
    results: "Yonas Enterprise LLC has helped clients improve financial organization by identifying capital gaps, planning funding timelines, reviewing working capital needs, and helping businesses better align revenue, debt, and expansion goals. Through improved finance flow planning, clients have been able to increase financial clarity, strengthen liquidity planning, and make better-informed decisions regarding capital use.",
    metricLabel: "Cash Visibility Loop",
    metricValue: "Real-Time Clarity",
    badge: "Revenue Cycles"
  },
  {
    id: "growth-development",
    title: "Growth-Focused Development",
    icon: ArrowUpRight,
    tagline: "Connecting Operations and Capital to Power Long-Term Scalability",
    quote: "Connecting business goals with funding readiness, lender requirements, capital access, and strategic development steps.",
    description: "Yonas Enterprise LLC supports business owners and enterprise clients with growth-focused development strategies that connect funding, operations, investment planning, and long-term expansion goals. This includes helping clients prepare for new locations, larger inventory capacity, commercial property acquisition, business scaling, equipment growth, market expansion, strategic partnerships, and revenue-generating opportunities.",
    results: "Yonas Enterprise LLC has helped clients build more practical growth plans by connecting their business goals with funding readiness, lender requirements, capital access, and strategic development steps. By helping clients access capital, improve credit allocations, and increase working capital capacity, Yonas Enterprise LLC has supported businesses in moving from short-term survival planning toward structured, expansion-focused growth.",
    metricLabel: "Scaling Velocity",
    metricValue: "Structured Expansion",
    badge: "Strategic Scaling"
  }
];

const ENTERPRISE_START_STEPS: StepItem[] = [
  {
    step: 1,
    phase: "Phase I: Capital Architecture",
    title: "Balance Sheet Health & Asset Shield Assessment",
    description: "Detailed review of enterprise borrowing needs, collateral position, balance sheet strength, and corporate entity shielding.",
    timeline: "24-48 Hours",
    completionPercentage: 33,
    statusBadge: "Capital Structuring",
    clarityInsight: "Eliminates high-interest ad-hoc borrowing by mapping debt service coverage directly to productive enterprise collateral.",
    deliverables: ["Balance Sheet Health Audit", "Collateral & Entity Shield Matrix", "Debt Optimization Blueprint"],
    icon: Landmark
  },
  {
    step: 2,
    phase: "Phase II: Facility Placement",
    title: "Tier-1 Commercial Credit Line & Reserve Structuring",
    description: "Structuring tailored commercial credit lines, working capital facilities, and equipment leasing schedules with Tier-1 institutional lenders.",
    timeline: "3-5 Business Days",
    completionPercentage: 66,
    statusBadge: "Facility Structuring",
    clarityInsight: "Coordinates directly with credit committees to negotiate institutional covenants and establish sovereign liquidity reserves.",
    deliverables: ["Commercial Credit Facility Package", "Reserve Allocation Model", "Lender Covenant Briefing"],
    icon: PiggyBank
  },
  {
    step: 3,
    phase: "Phase III: Strategic Expansion",
    title: "Capital Deployment & Multilocation Expansion",
    description: "Active deployment of structured funds into commercial property acquisition, heavy equipment expansion, or new market entries.",
    timeline: "7-14 Days",
    completionPercentage: 100,
    statusBadge: "Capital Deployed",
    clarityInsight: "Safeguards enterprise equity while driving scalable growth without diluting ownership or draining working liquidity.",
    deliverables: ["Expansion Capital Execution", "Disbursement Milestone Calendar", "Long-Term Reserve Governance"],
    icon: TrendingUp
  }
];

interface YonasEnterpriseSectionProps {
  onAction?: (serviceName: string) => void;
}

export default function YonasEnterpriseSection({ onAction }: YonasEnterpriseSectionProps = {}) {
  const [activeTab, setActiveTab] = useState<string>("capital-strategy");
  const [showDossierModal, setShowDossierModal] = useState<boolean>(false);
  
  // Interactive Simulator States
  const [targetCapital, setTargetCapital] = useState<number>(2500000); // desired expansion funding
  const [annualRevenue, setAnnualRevenue] = useState<number>(5000000); // client current baseline P&L
  const [readinessLevel, setReadinessLevel] = useState<"standard" | "capital-ready">("capital-ready");

  const selectedArea = ENTERPRISE_FOCUS_AREAS.find(area => area.id === activeTab) || ENTERPRISE_FOCUS_AREAS[0];

  // Simulator Formulas
  // If "capital-ready", we assume Yonas Enterprise Structured Coordination improves access factor
  const leverageMultiplier = readinessLevel === "capital-ready" ? 0.45 : 0.22;
  const estimatedCreditAllocation = Math.round(annualRevenue * leverageMultiplier);
  const capitalGap = Math.max(0, targetCapital - estimatedCreditAllocation);
  const targetMetPercent = Math.min(100, Math.round((estimatedCreditAllocation / targetCapital) * 100));

  // 12-Month Liquidity & Capital Growth Trajectory Data
  const trajectoryData = Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    // Ramp up matching compounding liquidity readiness
    const progress = Math.min(1, Math.sin((i / 11) * Math.PI / 2));
    const activeReserves = Math.round(estimatedCreditAllocation * (0.8 + 0.5 * progress * (readinessLevel === "capital-ready" ? 1.4 : 1.0)));
    const comparisonBaseline = Math.round(estimatedCreditAllocation * (0.7 + 0.15 * progress));

    return {
      monthName: `Month ${month}`,
      "Standard Capital Flow": comparisonBaseline,
      "Yonas Structured Capital Pathway": activeReserves,
      "Reserve Buffer": activeReserves - comparisonBaseline
    };
  });

  // Calculate dynamic responsive height based on parameters for advanced layout animation
  const dynamicHeight = readinessLevel === "capital-ready" ? 330 : 280;

  return (
    <section id="enterprise-operations" className="py-28 relative overflow-hidden bg-gradient-to-b from-[#02050d] via-[#080d1e] to-[#010307] border-t border-gold-500/20">
      
      {/* Laser Top Boundary Accent with Multi-layered Imperial Gold Glow */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#BF9C4E] to-transparent shadow-[0_0_28px_rgba(191,156,78,0.9)] z-20" />
      <div className="absolute inset-x-0 top-[2px] h-[1px] bg-gradient-to-r from-transparent via-amber-300/40 to-transparent z-20" />

      {/* Cybernetic High-Tech Grid Matrix Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#BF9C4E_0.8px,transparent_0.8px)] [background-size:28px_28px] opacity-[0.05] pointer-events-none z-0" />

      {/* Atmospheric Quantum Glowing Orbs */}
      <div className="absolute -top-24 left-1/4 w-[620px] h-[620px] bg-gradient-to-br from-amber-500/15 via-gold-500/8 to-transparent rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="absolute top-[35%] right-[-8%] w-[550px] h-[550px] bg-gradient-to-bl from-blue-600/12 via-indigo-600/8 to-transparent rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-gradient-to-tr from-emerald-600/10 via-amber-600/6 to-transparent rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Giant Ambient Watermark */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 text-[13vw] font-display font-black text-gold-400/[0.018] select-none pointer-events-none tracking-widest uppercase whitespace-nowrap z-0">
        YONAS ENTERPRISE
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Module Title Header Block: High-Impact Division Showcase (Front & Center) */}
        <div className="text-center max-w-4xl mx-auto mb-14 relative z-10">
          
          {/* Division 02 Titanium & Gold Pill Badge */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-gold-950/90 via-[#221808]/80 to-navy-950/90 border border-gold-400/40 shadow-[0_0_25px_rgba(212,175,55,0.25)] mb-5 backdrop-blur-md mx-auto">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-80" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-400" />
            </span>
            <span className="text-[10px] font-mono tracking-widest text-gold-300 font-black uppercase flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
              DIVISION 02 // STRATEGIC CAPITAL MOVEMENT &amp; GLOBAL HOLDINGS
            </span>
            <span className="text-gray-600 text-xs hidden sm:inline">•</span>
            <span className="text-[9px] font-mono text-gold-200/90 tracking-wider uppercase font-bold hidden sm:inline">
              COMMERCIAL CAPITAL &amp; ASSET EXPANSION
            </span>
            <span className="inline-flex px-1.5 py-0.5 rounded bg-gold-400/20 text-[8px] font-mono font-bold text-gold-300 border border-gold-400/40">
              FLAGSHIP SUITE
            </span>
          </div>

          {/* Authoritative Division Heading - Front and Center with Clickable Dossier Trigger */}
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.08] text-center select-none">
            <span
              role="button"
              tabIndex={0}
              onClick={() => setShowDossierModal(true)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setShowDossierModal(true); }}
              className="cursor-pointer text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-gold-200 to-amber-400 drop-shadow-[0_4px_35px_rgba(212,175,55,0.45)] hover:drop-shadow-[0_0_65px_rgba(212,175,55,0.85)] hover:from-gold-100 hover:via-white hover:to-amber-300 transition-all duration-300 select-none inline-block transform hover:scale-[1.02] active:scale-[0.98] outline-none"
              title="Click to launch interactive Yonas Enterprise Division Dossier"
            >
              Yonas Enterprise LLC
            </span>
            <span className="block text-xl sm:text-2xl lg:text-3xl font-display font-semibold text-gold-200/90 tracking-normal mt-3 text-center max-w-3xl mx-auto">
              Commercial Capital Coordination &amp; Strategic Real Estate Placement Center
            </span>
          </h2>

          {/* Interactive Inspection Chip */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <button
              type="button"
              onClick={() => setShowDossierModal(true)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-950/70 border border-gold-400/40 text-[9.5px] font-mono tracking-widest text-gold-300 hover:text-white uppercase font-bold hover:bg-gold-900/60 transition-all cursor-pointer shadow-sm group"
            >
              <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
              <span>Inspect Division Dossier</span>
              <ArrowUpRight className="w-3 h-3 text-gold-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <p className="text-sm sm:text-base font-light text-gray-300 mt-4 max-w-3xl mx-auto leading-relaxed text-center">
            As the capitalization vanguard of <strong className="text-white font-medium">Yonas Global Group LLC</strong>, Yonas Enterprise LLC structures commercial credit lines, orchestrates strategic liquidity movement, and engineers multi-market real estate and business expansion pathways. We safeguard founder equity while unlocking institutional-scale capital deployment.
          </p>

          {/* Centered Quick Action Command Deck */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <button
              type="button"
              onClick={() => onAction?.("Commercial Capital Strategy & Funding")}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-amber-400 via-gold-400 to-amber-500 hover:from-amber-300 hover:to-gold-300 text-navy-950 text-xs font-mono font-black tracking-wider uppercase transition-all shadow-lg shadow-gold-500/25 hover:shadow-gold-400/40 cursor-pointer transform hover:scale-[1.02]"
            >
              <span>Deploy Capital Intake</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setReadinessLevel("capital-ready");
                setTargetCapital(5000000);
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-gold-950/70 hover:bg-gold-900/70 text-gold-200 border border-gold-500/40 text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5 text-gold-400" />
              <span>Simulate $5M Facility</span>
            </button>
          </div>

          {/* Division Key Performance Quick-Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-6 border-t border-gold-500/20 max-w-3xl mx-auto text-center">
            <div className="p-3 rounded-lg bg-[#161205]/80 border border-gold-500/25">
              <div className="flex items-center justify-center gap-1.5 text-gold-400 text-[9px] font-mono uppercase tracking-wider font-bold">
                <Landmark className="w-3 h-3 text-gold-400" />
                Credit Facility
              </div>
              <div className="text-base sm:text-xl font-black text-white font-mono mt-0.5">Tier-1</div>
              <div className="text-[8.5px] text-gray-400 truncate">Lending Syndicate</div>
            </div>
            <div className="p-3 rounded-lg bg-[#161205]/80 border border-gold-500/25">
              <div className="flex items-center justify-center gap-1.5 text-amber-400 text-[9px] font-mono uppercase tracking-wider font-bold">
                <Zap className="w-3 h-3 text-amber-400" />
                Leverage
              </div>
              <div className="text-base sm:text-xl font-black text-white font-mono mt-0.5">0.45x</div>
              <div className="text-[8.5px] text-gray-400 truncate">Asset Multiplier</div>
            </div>
            <div className="p-3 rounded-lg bg-[#161205]/80 border border-gold-500/25">
              <div className="flex items-center justify-center gap-1.5 text-emerald-400 text-[9px] font-mono uppercase tracking-wider font-bold">
                <TrendingUp className="w-3 h-3 text-emerald-400" />
                Disbursement
              </div>
              <div className="text-base sm:text-xl font-black text-white font-mono mt-0.5">7-14 Days</div>
              <div className="text-[8.5px] text-gray-400 truncate">Capital Velocity</div>
            </div>
            <div className="p-3 rounded-lg bg-[#161205]/80 border border-gold-500/25">
              <div className="flex items-center justify-center gap-1.5 text-gold-300 text-[9px] font-mono uppercase tracking-wider font-bold">
                <ShieldCheck className="w-3 h-3 text-gold-300" />
                Governance
              </div>
              <div className="text-base sm:text-xl font-black text-white font-mono mt-0.5">100%</div>
              <div className="text-[8.5px] text-gray-400 truncate">Retained Equity</div>
            </div>
          </div>
        </div>

        {/* Interactive Division Dossier Modal for Yonas Enterprise LLC */}
        <AnimatePresence>
          {showDossierModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-xl">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.25 }}
                className="w-full max-w-3xl rounded-2xl bg-gradient-to-br from-[#1c1507] via-[#0d1020] to-[#04060e] border-2 border-gold-400/60 shadow-[0_0_80px_rgba(212,175,55,0.35)] relative overflow-hidden max-h-[90vh] flex flex-col"
              >
                {/* Modal Header */}
                <div className="p-6 border-b border-gold-500/25 flex items-center justify-between relative z-10 bg-[#171105]/90">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gold-400/20 border border-gold-400/40 flex items-center justify-center text-gold-300">
                      <Building2 className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-black text-gold-400 uppercase tracking-widest">
                          DIVISION 02 // EXECUTIVE DOSSIER
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-ping" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-display font-black text-white tracking-tight">
                        Yonas Enterprise LLC
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowDossierModal(false)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
                    aria-label="Close dossier modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Scrollable Body */}
                <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-left relative z-10">
                  {/* Executive Mandate */}
                  <div>
                    <h4 className="text-[10px] font-mono text-gold-400 uppercase tracking-widest font-black mb-2 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5" /> Division Mandate &amp; Capital Architecture
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                      Yonas Enterprise LLC is the capitalization and asset holding pillar of Yonas Global Group LLC. The division orchestrates structured real estate acquisitions, arranges institutional credit lines, and designs robust corporate liquidity cushions to empower founders while maintaining 100% equity governance.
                    </p>
                  </div>

                  {/* Core Metrics Quad */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3 rounded-lg bg-[#140e04] border border-gold-500/25">
                      <div className="text-[9px] font-mono text-gold-400 uppercase">Capital Facility</div>
                      <div className="text-lg font-black text-white font-mono mt-0.5">Tier-1</div>
                      <div className="text-[8px] text-gray-400">Institutional Syndicate</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#140e04] border border-gold-500/25">
                      <div className="text-[9px] font-mono text-amber-400 uppercase">Collateral Ratio</div>
                      <div className="text-lg font-black text-white font-mono mt-0.5">0.45x</div>
                      <div className="text-[8px] text-gray-400">Conservative Covenant</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#140e04] border border-gold-500/25">
                      <div className="text-[9px] font-mono text-emerald-400 uppercase">Deployment Speed</div>
                      <div className="text-lg font-black text-white font-mono mt-0.5">7-14 Days</div>
                      <div className="text-[8px] text-gray-400">Disbursement window</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#140e04] border border-gold-500/25">
                      <div className="text-[9px] font-mono text-gold-300 uppercase">Founder Equity</div>
                      <div className="text-lg font-black text-white font-mono mt-0.5">100%</div>
                      <div className="text-[8px] text-gray-400">Zero Dilution Mandate</div>
                    </div>
                  </div>

                  {/* Strategic Capabilities */}
                  <div>
                    <h4 className="text-[10px] font-mono text-gold-400 uppercase tracking-widest font-black mb-2">
                      Core Capital Structuring Disciplines
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-300 font-mono">
                      <div className="p-2.5 rounded bg-white/[0.03] border border-white/5 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                        <span>Commercial Real Estate Syndication &amp; Placement</span>
                      </div>
                      <div className="p-2.5 rounded bg-white/[0.03] border border-white/5 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                        <span>Asset-Backed Revolving Credit Lines</span>
                      </div>
                      <div className="p-2.5 rounded bg-white/[0.03] border border-white/5 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                        <span>Corporate Entity Ringfencing &amp; Risk Partitioning</span>
                      </div>
                      <div className="p-2.5 rounded bg-white/[0.03] border border-white/5 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-400" />
                        <span>Working Capital &amp; Inventory Liquidity Buffers</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="p-4 sm:p-6 border-t border-gold-500/25 bg-[#171105]/90 flex items-center justify-between gap-4">
                  <div className="text-[9px] font-mono text-gray-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
                    <span>Statutory Asset Ringfence Secured</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowDossierModal(false);
                      onAction?.("Commercial Capital Strategy & Funding");
                    }}
                    className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-amber-400 via-gold-400 to-amber-500 hover:from-amber-300 hover:to-gold-300 text-navy-950 font-black text-xs font-mono tracking-widest uppercase transition-all shadow-lg shadow-gold-500/25 cursor-pointer transform hover:scale-[1.02]"
                  >
                    Deploy Capital Intake
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Dynamic Dual Panel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Left Block (Col Span 7): Focus Areas Tab Switcher & Content */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            
            {/* Vertical/Horizontal Navigation Pills */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5 mb-6">
              {ENTERPRISE_FOCUS_AREAS.map(area => {
                const Icon = area.icon;
                const isActive = activeTab === area.id;
                return (
                  <button
                    key={area.id}
                    id={`tab-enterprise-${area.id}`}
                    type="button"
                    onClick={() => setActiveTab(area.id)}
                    className={`p-3 rounded-lg border text-center flex flex-col items-center justify-center gap-2 transition-all cursor-pointer duration-300 ${
                      isActive 
                        ? "bg-gradient-to-r from-[#201807] to-[#0c1022] border-gold-400 text-gold-100 shadow-[0_0_20px_rgba(212,175,55,0.25)] transform scale-[1.01]"
                        : "bg-navy-950/40 border-white/10 text-gray-400 hover:text-white hover:border-gold-500/30 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className={`p-1 rounded ${isActive ? 'bg-gold-400/20 text-gold-300' : 'bg-white/5 text-gray-500'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[9px] font-mono font-bold tracking-tight block truncate w-full">
                      {area.title.split(" ")[1] || area.title.split(" ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Content Display Card with Slide Animation */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="flex-1 p-6 md:p-8 rounded-xl bg-gradient-to-br from-[#120e05] via-[#090b16] to-[#03050c] border border-gold-500/30 shadow-[0_4px_35px_rgba(212,175,55,0.12)] flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-44 h-44 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.12),transparent_70%)] pointer-events-none" />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-2.5 py-0.5 bg-gold-400/15 border border-gold-400/40 text-[9px] font-mono font-bold tracking-widest text-gold-300 rounded uppercase">
                      {selectedArea.badge}
                    </span>
                    <span className="text-[10px] text-gold-200/60 font-mono">Yonas Enterprise Capital Pillar</span>
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight font-sans">
                    {selectedArea.title}
                  </h3>
                  <p className="text-xs font-mono text-gold-300 mt-1.5 italic">
                    "{selectedArea.quote}"
                  </p>

                  <p className="text-xs text-gray-300 font-light mt-4 leading-relaxed">
                    {selectedArea.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-gold-500/15">
                    <h4 className="text-[10px] font-mono text-gold-400 uppercase font-bold tracking-wider mb-2">
                      Client Impact &amp; Outcome Framework
                    </h4>
                    <p className="text-xs text-gray-400 font-light leading-relaxed">
                      {selectedArea.results}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-gold-500/15 flex items-center justify-between text-[11px] font-mono relative z-10">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-gray-400">{selectedArea.metricLabel}:</span>
                  </div>
                  <span className="text-white font-bold">{selectedArea.metricValue}</span>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

          {/* Right Block (Col Span 5): Commercial Leverage & Readiness Simulator */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 md:p-8 rounded-xl bg-gradient-to-br from-[#140e05] via-[#090b16] to-[#03050c] border-2 border-gold-400/30 shadow-[0_0_40px_rgba(212,175,55,0.14)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-44 h-44 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.1),transparent_65%)] pointer-events-none" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-gold-500/20">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-gold-400" />
                  <span className="text-xs font-mono font-black text-white tracking-wide uppercase">
                    YONAS ENTERPRISE CAPITAL SIMULATOR V2.4
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[8px] font-mono text-gold-300 font-bold">TIER-1 COVENANT READY</span>
                </div>
              </div>

              <p className="text-xs text-gray-400 font-light mb-6">
                Analyze and coordinate potential capital positioning based on enterprise metrics, credit allocations, and structural readiness levels.
              </p>

              <div className="space-y-6">
                
                {/* Parameter 1: Expansion Capital Target */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-semibold">
                      Target Funding Need 
                    </label>
                    <span className="text-xs font-mono font-bold text-white">
                      ${(targetCapital / 1000).toLocaleString()}k
                    </span>
                  </div>
                  <input 
                    type="range"
                    min={500000}
                    max={10000000}
                    step={250000}
                    value={targetCapital}
                    onChange={(e) => setTargetCapital(Number(e.target.value))}
                    className="w-full h-1 bg-navy-950 rounded-lg appearance-none cursor-pointer accent-gold-400"
                  />
                  <div className="flex justify-between text-[8px] font-mono text-gray-600 mt-1">
                    <span>$500k</span>
                    <span>$10M Target Max</span>
                  </div>
                </div>

                {/* Parameter 2: Annual Revenue Baseline */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-semibold">
                      Annual Revenue Position
                    </label>
                    <span className="text-xs font-mono font-bold text-[#bf9c4e]">
                      ${(annualRevenue / 1000).toLocaleString()}k
                    </span>
                  </div>
                  <input 
                    type="range"
                    min={1000000}
                    max={25000000}
                    step={500000}
                    value={annualRevenue}
                    onChange={(e) => setAnnualRevenue(Number(e.target.value))}
                    className="w-full h-1 bg-navy-950 rounded-lg appearance-none cursor-pointer accent-blue-400"
                  />
                  <div className="flex justify-between text-[8px] font-mono text-gray-600 mt-1">
                    <span>$1M</span>
                    <span>$25M P&L Matrix</span>
                  </div>
                </div>

                {/* Parameter 3: Operational Capital Readiness Status Toggle */}
                <div className="bg-[#03060c] border border-white/5 rounded-lg p-3 flex items-center justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="text-[8px] font-mono text-gold-400 uppercase font-black tracking-widest">Readiness Level</span>
                    <span className="text-[10px] text-gray-300 font-semibold font-sans mt-0.5">
                      {readinessLevel === "capital-ready" ? "Yonas Structured (+45% Factor)" : "Standard Position (22% Factor)"}
                    </span>
                  </div>
                  
                  <div 
                    onClick={() => setReadinessLevel(prev => prev === "capital-ready" ? "standard" : "capital-ready")}
                    className="relative h-6 w-24 bg-navy-950 border border-white/10 rounded-full p-1 cursor-pointer select-none flex items-center justify-between text-[8px] font-mono font-extrabold"
                  >
                    <motion.div
                      className="absolute top-0.5 bottom-0.5 rounded-full bg-gold-400"
                      layout
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      style={{
                        left: readinessLevel === "standard" ? "2px" : "46px",
                        width: "46px"
                      }}
                    />
                    <span className={`z-10 w-1/2 text-center transition-colors duration-200 ${readinessLevel === "standard" ? "text-navy-950" : "text-gray-500"}`}>
                      BASE
                    </span>
                    <span className={`z-10 w-1/2 text-center transition-colors duration-200 ${readinessLevel === "capital-ready" ? "text-navy-950" : "text-gray-500"}`}>
                      READY
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Simulated Live Outputs */}
            <div className="mt-8 pt-6 border-t border-white/5 space-y-4">
              
              <div className="grid grid-cols-2 gap-3.5">
                <div className="bg-[#03060c] border border-white/5 p-3 rounded">
                  <span className="block text-[8px] font-mono text-gray-500 uppercase tracking-wider">Estimated Allocation</span>
                  <div className="text-base font-bold text-white mt-1">
                    ${estimatedCreditAllocation.toLocaleString()}
                  </div>
                </div>
                <div className="bg-[#03060c] border border-white/5 p-3 rounded">
                  <span className="block text-[8px] font-mono text-gray-500 uppercase tracking-wider">Residual Capital Gap</span>
                  <div className="text-base font-bold text-[#bf9c4e] mt-1">
                    ${capitalGap.toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Matching Indicator bar */}
              <div className="bg-[#03060c] border border-white/5 p-3.5 rounded space-y-2">
                <div className="flex justify-between items-center text-[9px] font-mono text-gray-400">
                  <span className="uppercase font-bold tracking-wider">Lending Readiness Index</span>
                  <span className="text-emerald-400 font-extrabold">{targetMetPercent}% Capacity</span>
                </div>
                <div className="h-2 w-full bg-navy-950 rounded-full overflow-hidden flex relative">
                  <motion.div 
                    animate={{ width: `${targetMetPercent}%` }}
                    transition={{ type: "spring", stiffness: 70, damping: 15 }}
                    className="h-full bg-gradient-to-r from-blue-500 via-[#BF9C4E] to-gold-400"
                  />
                </div>
                <p className="text-[8px] font-mono text-gray-500 leading-normal">
                  {readinessLevel === "capital-ready" 
                    ? "✓ Document structure aligned. Strategic capital path significantly enhances overall borrow/credit capacity." 
                    : "⚠️ Standard baseline. Transition to 'Yonas Ready' parameters to optimize lender matching presentation."
                  }
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* 12-Month Potential Growth Trajectory Area Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mt-8 border border-white/5 rounded-lg bg-navy-950/20 p-6 md:p-8"
        >
          <div className="flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-blue-400/5 border border-blue-500/20 text-[9px] font-mono tracking-widest text-blue-400 font-bold rounded mb-3 uppercase">
                Active Trajectory Graph
              </span>
              <h3 className="text-xl font-bold text-white font-sans tracking-tight">
                Potential Working Capital Trajectory (12 Decisive Months)
              </h3>
              <p className="text-xs text-gray-400 font-light mt-1 animate-pulse">
                Dynamic projection illustrating compound capital movement, reserve buffers, and structured pathways relative to conservative baselines.
              </p>
            </div>
            
            {/* Legend / Metrics */}
            <div className="flex flex-wrap gap-4 font-mono text-[10px]">
              <div className="flex items-center gap-2 bg-[#050a14] border border-white/5 px-2.5 py-1.5 rounded">
                <div className="w-2.5 h-2.5 rounded-full bg-[#bf9c4e]" />
                <span className="text-gray-400 font-medium">Yonas Pathway Model:</span>
                <span className="text-white font-bold">${(trajectoryData[11]["Yonas Structured Capital Pathway"] / 1000).toFixed(0)}k</span>
              </div>
              <div className="flex items-center gap-2 bg-[#050a14] border border-white/5 px-2.5 py-1.5 rounded">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                <span className="text-gray-400 font-medium">Standard Flow Model:</span>
                <span className="text-white font-bold">${(trajectoryData[11]["Standard Capital Flow"] / 1000).toFixed(0)}k</span>
              </div>
              <div className="flex items-center gap-2 bg-emerald-950/20 border border-emerald-500/20 px-2.5 py-1.5 rounded text-emerald-400">
                <span className="font-extrabold">Liquidity Lift:</span>
                <span className="font-black">+{readinessLevel === "capital-ready" ? "145%" : "80%"}</span>
              </div>
            </div>
          </div>

          {/* Interactive Recharts Area/Line Chart */}
          <motion.div 
            animate={{ height: dynamicHeight }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="w-full bg-[#050914]/80 border border-white/5 rounded-lg p-4 relative overflow-hidden"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={trajectoryData}
                margin={{ top: 15, right: 15, left: 10, bottom: 5 }}
              >
                <defs>
                  <linearGradient id="colorYonasEnterprise" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#bf9c4e" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#bf9c4e" stopOpacity={0.01} />
                  </linearGradient>
                  <linearGradient id="colorStandardEnterprise" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.12} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.00} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                <XAxis 
                  dataKey="monthName" 
                  stroke="rgba(255,255,255,0.2)" 
                  fontSize={9} 
                  fontFamily="monospace"
                  tickLine={false}
                  axisLine={{ stroke: 'rgba(255,255,255,0.05)' }}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.2)" 
                  fontSize={9} 
                  fontFamily="monospace" 
                  tickLine={false}
                  axisLine={{ stroke: 'rgba(255,255,255,0.05)' }}
                  tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const yonasVal = payload[0].value as number;
                      const standardVal = payload[1].value as number;
                      const variance = yonasVal - standardVal;
                      return (
                        <div className="bg-[#050a14]/95 border border-white/10 p-3.5 rounded shadow-2xl font-mono text-[9px] space-y-2 max-w-[210px]">
                          <p className="text-white font-extrabold text-[10px] pb-1 border-b border-white/5">{label}</p>
                          <div className="space-y-1">
                            <div className="flex justify-between gap-4">
                              <span className="text-[#bf9c4e] font-bold">Yonas Structured:</span>
                              <span className="text-white font-bold">${yonasVal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between gap-4">
                              <span className="text-blue-400">Standard Flow:</span>
                              <span className="text-white">${standardVal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between gap-4 border-t border-white/5 pt-1 mt-1 text-emerald-400 font-medium">
                              <span>Liquidity Buffer:</span>
                              <span className="font-bold">+${variance.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="Yonas Structured Capital Pathway"
                  stroke="#bf9c4e"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorYonasEnterprise)"
                  activeDot={{ r: 5, stroke: '#bf9c4e', strokeWidth: 1.5, fill: '#02050c' }}
                />
                <Area
                  type="monotone"
                  dataKey="Standard Capital Flow"
                  stroke="#3b82f6"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  fillOpacity={1}
                  fill="url(#colorStandardEnterprise)"
                  activeDot={{ r: 4, stroke: '#3b82f6', strokeWidth: 1, fill: '#02050c' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
          
          <div className="flex items-center gap-1.5 text-gray-500 font-mono text-[8px] mt-3">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" />
            <span>Operational simulation inputs map capital variables dynamically to standard and ready liquidity metrics.</span>
          </div>
        </motion.div>

        {/* ========================================================= */}
        {/* SUCCESS METRICS: ENTERPRISE CAPITAL & WEALTH BENCHMARKS */}
        {/* ========================================================= */}
        <SuccessMetricsSection 
          sectionId="enterprise-success-metrics"
          divisionBadge="Yonas Enterprise LLC • Capital & Reserves Ledger"
          title="Capital Strategy & Wealth Success Metrics"
          subtitle="Empirical proof of sovereign asset ringfencing, institutional capital yield acceleration, and systematic tax drag compression across client portfolios."
          themeColor="amber"
          onExploreAction={() => onAction?.("Commercial Capital Strategy & Funding")}
          actionButtonLabel="Audit Capital Strategy"
          kpis={[
            {
              id: "asset-shielding",
              keyLabel: "Key Metric 01",
              title: "Capital Shielding & Ringfencing Ratio",
              value: "99.98%",
              unit: "Fenced",
              comparisonText: "Zero cross-entity contagion across 450+ enterprise audits",
              description: "Complete legal and sovereign segregation of holding balance sheets from operating liability vectors.",
              icon: ShieldAlert,
              chartType: "area",
              chartTitle: "Sovereign Asset Protection & Ringfence Efficiency",
              chartSubtitle: "Percentage of corporate liquidity shielded against third-party operational litigation.",
              chartData: [
                { period: "Yr 1", protectedCapital: 98.6, peerExposure: 54.2 },
                { period: "Yr 2", protectedCapital: 99.2, peerExposure: 52.8 },
                { period: "Yr 3", protectedCapital: 99.7, peerExposure: 49.5 },
                { period: "Yr 4", protectedCapital: 99.9, peerExposure: 47.1 },
                { period: "Yr 5", protectedCapital: 99.98, peerExposure: 44.6 }
              ],
              series: [
                { dataKey: "protectedCapital", name: "Yonas Enterprise Shielding (%)", color: "#F59E0B", fillOpacity: 0.45, unit: "%" },
                { dataKey: "peerExposure", name: "Unstructured Commercial Baseline (%)", color: "#64748B", fillOpacity: 0.15, unit: "%" }
              ],
              yAxisUnit: "%",
              yAxisDomain: [40, 100]
            },
            {
              id: "portfolio-yield",
              keyLabel: "Key Metric 02",
              title: "Blended Corporate Capital Yield",
              value: "14.8%",
              unit: "Net IRR",
              comparisonText: "+7.6% over passive treasury/S&P benchmark",
              description: "Achieved via structured private placement syndicates, DSCR note participation, and strategic asset rollups.",
              icon: TrendingUp,
              chartType: "bar",
              chartTitle: "Enterprise Asset Portfolio Internal Rate of Return (IRR)",
              chartSubtitle: "Annualized net return across corporate capital reserve deployments.",
              chartData: [
                { period: "2022", yonasYield: 13.9, benchmarkYield: 6.8 },
                { period: "2023", yonasYield: 14.4, benchmarkYield: 7.1 },
                { period: "2024", yonasYield: 14.8, benchmarkYield: 7.4 },
                { period: "2025", yonasYield: 15.2, benchmarkYield: 7.6 }
              ],
              series: [
                { dataKey: "yonasYield", name: "Yonas Enterprise Yield (%)", color: "#E5B842", unit: "%" },
                { dataKey: "benchmarkYield", name: "Standard Treasury/S&P Benchmark (%)", color: "#64748B", unit: "%" }
              ],
              yAxisUnit: "%",
              yAxisDomain: [0, 20]
            },
            {
              id: "tax-drag",
              keyLabel: "Key Metric 03",
              title: "Tax Drag & Fiduciary Friction Reduction",
              value: "-41.2%",
              unit: "Savings",
              comparisonText: "Compressed tax friction via multi-tier entity apportionment",
              description: "Systematic utilization of lawful corporate write-downs, depreciation schedules, and holding allocation.",
              icon: Landmark,
              chartType: "line",
              chartTitle: "Effective Corporate Tax Drag Reduction",
              chartSubtitle: "Cumulative basis points reduction in net corporate tax exposure post-structuring.",
              chartData: [
                { period: "Q1", taxDragReduction: 22.4, baseline: 0 },
                { period: "Q2", taxDragReduction: 28.9, baseline: 0 },
                { period: "Q3", taxDragReduction: 35.1, baseline: 0 },
                { period: "Q4", taxDragReduction: 41.2, baseline: 0 }
              ],
              series: [
                { dataKey: "taxDragReduction", name: "Tax Friction Compression (%)", color: "#10B981", unit: "%" },
                { dataKey: "baseline", name: "Unstructured Corporate Baseline", color: "#64748B", unit: "%" }
              ],
              yAxisUnit: "%"
            }
          ]}
        />

        {/* ========================================================= */}
        {/* THREE STEPS TO GET STARTED: CAPITAL STRATEGY & SCALING ROADMAP */}
        {/* ========================================================= */}
        <StepProgressIndicator 
          sectionId="enterprise-three-steps"
          badgeText="Three Steps to Get Started • Enterprise Capital Strategy"
          title="Three Steps to Get Started"
          subtitle="A structured 3-phase roadmap from balance sheet stress-testing to institutional credit facility structuring and strategic multi-market expansion. Hover or click each milestone for interactive progress animations and strategic feedback."
          steps={ENTERPRISE_START_STEPS}
          themeColor="amber"
          actionButtonLabel="Structure Capital"
          onAction={() => onAction?.("Commercial Capital Strategy & Funding")}
        />

        {/* ========================================================= */}
        {/* COMPLIANCE & REGULATORY SECTION: ASSET PROTECTION & FINCEN */}
        {/* ========================================================= */}
        <ComplianceRegulatorySection 
          sectionId="enterprise-compliance-regulatory"
          badgeText="Corporate Capital Governance & Sovereign Protection"
          title="Compliance & Regulatory Standards:"
          titleHighlight="LLC Veil Defense, FinCEN BOI & UCC-1 Priority"
          subtitle="Yonas Enterprise LLC structures capital pathways under strict compliance with state corporate statutory codes, federal FinCEN ownership transparency regulations, and UCC-1 priority perfection."
          themeColor="amber"
          legalNotice="All enterprise capital and holding structures are engineered in compliance with Delaware Code Title 6, federal Corporate Transparency Act mandates, and Article 9 of the Uniform Commercial Code. Independent legal audits ensure complete asset protection integrity."
          standards={[
            {
              id: "corporate-veil",
              shortTitle: "LLC Veil Defense",
              badgeLabel: "Sovereign Asset Protection",
              codification: "Delaware Code Title 6 / ULLCA",
              governingStatute: "Uniform Limited Liability Company Act",
              regulatoryAuthority: "Delaware Chancery & State Secretaries of State",
              fiduciaryCommitment: "Enforces ironclad separation of personal and operational liabilities through customized operating agreements, dedicated capital accounts, and formal board resolutions.",
              summary: "Guarantees corporate veil durability against reverse-piercing claims, protecting enterprise equity and proprietary IP from operational lawsuits originating in operating branches.",
              rules: [
                "Mandated maintenance of separate corporate banking accounts and balance sheets",
                "Formal documentation of capital contributions and intercompany promissory notes",
                "Strict prohibition of commingling personal and company funds"
              ],
              borrowerProtections: [
                "Absolute personal asset insulation from commercial business liabilities",
                "Pre-structured charging order protections for multi-member holding units",
                "Protected intellectual property holding structures insulated from creditors"
              ],
              verificationMetric: { label: "Veil Audit", value: "100% Defensible" },
              icon: Landmark
            },
            {
              id: "fincen-boi",
              shortTitle: "FinCEN Corporate Transparency",
              badgeLabel: "Federal Transparency Mandate",
              codification: "31 U.S.C. § 5336 / 31 CFR § 1010.380",
              governingStatute: "Corporate Transparency Act (CTA)",
              regulatoryAuthority: "Financial Crimes Enforcement Network (FinCEN)",
              fiduciaryCommitment: "Maintains real-time Beneficial Ownership Information (BOI) filings with the U.S. Treasury, protecting enterprise entities from severe civil and criminal statutory penalties.",
              summary: "Requires non-exempt U.S. reporting companies to disclose verified beneficial ownership information to FinCEN within mandated statutory deadlines.",
              rules: [
                "Timely initial and updated BOI filings with secure FinCEN identifier tracking",
                "Verification of individual owners holding 25%+ equity or substantial control",
                "Annual corporate governance compliance reviews to capture ownership changes"
              ],
              borrowerProtections: [
                "Immunity from non-compliance fines up to $500/day and federal statutory enforcement",
                "Secure encrypted storage of all beneficial owner identification data",
                "Full clean-bill compliance certification for tier-1 bank and institutional lenders"
              ],
              verificationMetric: { label: "FinCEN Status", value: "Verified Active" },
              icon: ShieldCheck
            },
            {
              id: "ucc-priority",
              shortTitle: "UCC-1 Senior Priority",
              badgeLabel: "Uniform Commercial Code",
              codification: "UCC Article 9 / Secured Transactions",
              governingStatute: "Uniform Commercial Code (UCC)",
              regulatoryAuthority: "State Secretary of State Commercial Lien Registry",
              fiduciaryCommitment: "Establishes perfected senior security interest rankings for internal loans, safeguarding equity holders ahead of unsecured commercial creditors.",
              summary: "Governs secured transactions involving personal property, receivables, inventory, and equipment, allowing enterprise entities to establish senior lien perfection.",
              rules: [
                "Timely filing of UCC-1 financing statements with accurate collateral schedules",
                "Five-year continuation statement tracking and lien priority maintenance",
                "Cross-collateralization and intercreditor subordination agreement structuring"
              ],
              borrowerProtections: [
                "Senior repayment priority in bankruptcy or debt restructuring events",
                "Insulated accounts receivable and equipment assets protected from junior claimants",
                "Transparent public record establishing indisputable collateral ownership"
              ],
              verificationMetric: { label: "Lien Perfection", value: "First-Priority" },
              icon: Scale
            }
          ]}
        />

        {/* Division Call-To-Action Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 p-8 rounded-xl bg-gradient-to-br from-[#1c1508] via-[#0d1022] to-[#04060e] border-2 border-gold-400/40 relative overflow-hidden group shadow-[0_0_50px_rgba(212,175,55,0.18)]"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.14),transparent_70%)] pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-amber-500/10 rounded-full blur-[80px] pointer-events-none animate-pulse" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-400/15 border border-gold-400/40 text-[9.5px] font-mono tracking-widest text-gold-300 font-bold uppercase mb-4">
                <Building2 className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
                Yonas Enterprise LLC // Structure Fiduciary Reserves
              </span>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight mb-3">
                Unlock Secure Credit Allocations &amp; Reclaim Working Capital
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                Yonas Enterprise LLC structures capital placement paths specifically designed to optimize cash flow velocity. Secure your corporate reserves, protect brand asset lanes, and integrate structured capital pathways that mitigate raw market interest rate premiums.
              </p>
            </div>
            <div className="flex-shrink-0 flex items-center">
              <button
                type="button"
                onClick={() => onAction?.("Commercial Capital Strategy & Funding")}
                className="w-full md:w-auto px-7 py-4 rounded-lg bg-gradient-to-r from-amber-400 via-gold-400 to-amber-500 hover:from-amber-300 hover:to-gold-300 text-navy-950 font-black text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-xl shadow-gold-500/25 cursor-pointer transform group-hover:scale-[1.02]"
              >
                <span>Secure Funding Allocation</span>
                <ArrowRight className="w-4 h-4 text-navy-950 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Executive Inquiry FAQ Accordion */}
        <ExecutiveInquiryAccordion divisionId="yonas-enterprise" />

        {/* Detailed Impact & Verification Disclosure block */}
        <div className="mt-16 border border-white/5 rounded-lg bg-navy-950/20 p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-[8px] font-mono text-gold-400 uppercase font-black tracking-widest bg-white/5 px-2 py-0.5 rounded leading-none mb-3">
                REGULATORY COMPLIANCE AND RESULTS STATEMENT
              </span>
              <h4 className="text-sm font-bold text-white mb-2 font-sans tracking-tight">
                Enterprise Capital Position and Verification Criteria
              </h4>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Through structured capital planning and lending coordination support, Yonas Enterprise LLC has helped enterprise clients access funding capital, secure credit allocations, improve liquidity, and increase available working capital for growth-focused business needs.
              </p>
              <p className="text-xs text-gray-500 font-light leading-relaxed mt-2.5">
                Results vary based on business type, credit profile, revenue history, financial documentation, collateral strength, lender requirements, market conditions, and client eligibility. Actual results vary based on business type, credit profile, revenue history, documentation quality, collateral, lender requirements, market conditions, industry type, and the client’s ability to meet underwriting or funding guidelines.
              </p>
            </div>
            
            <div className="w-full md:w-auto bg-[#040811] p-4.5 rounded-lg border border-white/5 flex items-center gap-3.5 min-w-[200px]">
              <div className="w-9 h-9 rounded bg-[#BF9C4E]/10 flex items-center justify-center text-gold-400 flex-shrink-0">
                <Landmark className="w-4.5 h-4.5" />
              </div>
              <div className="space-y-0.5">
                <span className="block text-[8px] font-mono text-gray-500 uppercase tracking-widest leading-none">UNDERWRITTEN BY</span>
                <span className="block text-xs text-white font-extrabold uppercase font-sans tracking-wide leading-tight">Yonas Enterprise LLC</span>
                <span className="block text-[9px] text-[#bf9c4e] font-mono tracking-tighter">CO-REGISTRY // 2026-ACTIVE</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
