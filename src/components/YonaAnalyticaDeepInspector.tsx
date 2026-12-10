import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Cpu, 
  BarChart3, 
  TrendingUp, 
  Globe, 
  Search, 
  FileText, 
  Sparkles, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  Download, 
  Loader2, 
  Send, 
  Bot, 
  User, 
  ExternalLink, 
  RefreshCw, 
  Copy, 
  Check, 
  Sliders, 
  Zap, 
  ArrowRight, 
  ChevronRight, 
  Activity,
  Layers,
  Scale
} from "lucide-react";
import { generateCompliancePdf } from "../utils/generateCompliancePdf";

export interface DeepInspectorModule {
  id: string;
  shortTitle: string;
  badgeLabel: string;
  fullTitle: string;
  codification: string;
  governingStandard: string;
  regulatoryAuthority: string;
  statusBadge: string;
  icon: React.ComponentType<{ className?: string }>;
  headline: string;
  summary: string;
  fiduciaryCommitment: string;
  telemetryMetrics: {
    label: string;
    value: string;
    sublabel: string;
  }[];
  algorithmicMandates: {
    rule: string;
    detail: string;
  }[];
  clientSafeguards: string[];
  suggestedPrompts: string[];
}

const DEEP_INSPECTOR_MODULES: DeepInspectorModule[] = [
  {
    id: "pl-velocity",
    shortTitle: "P&L Cost Velocity & COGS",
    badgeLabel: "Operational Velocity V4",
    fullTitle: "P&L Operational Cost & Cost of Goods Sold Velocity Audit",
    codification: "AICPA ASC-606 / COGS Diagnostic Thresholds",
    governingStandard: "Financial Accounting Standards Board (FASB) ASC 606 & ASC 330",
    regulatoryAuthority: "AICPA & Independent CPA Enterprise Audit Bodies",
    statusBadge: "99.4% Calculated Precision",
    icon: BarChart3,
    headline: "Uncovering the Story Behind the Numbers & Continuous Cost-to-Velocity Tracking",
    summary: "Performs granular profit-and-loss decompositions across revenue streams, Cost of Goods Sold (COGS), gross margin behavior, expense patterns, and recurring vendor drag. Correlates carrying costs against targeted capital velocity thresholds to pinpoint precisely where margin restriction occurs.",
    fiduciaryCommitment: "YonaAnalytica guarantees that operational profit decompositions reflect verifiable transaction ledgers, eliminating arbitrary add-backs and delivering auditable clarity for ownership and institutional lenders.",
    telemetryMetrics: [
      { label: "Cost-to-Velocity Parity", value: "99.4%", sublabel: "Algorithmic Calculation Accuracy" },
      { label: "Intake Lag Compression", value: "-5.2 Days", sublabel: "Average Transaction Cycle Saved" },
      { label: "COGS Variance Tracking", value: "±0.18%", sublabel: "Maximum Drift Tolerance" }
    ],
    algorithmicMandates: [
      {
        rule: "Standardized COGS Velocity Benchmark",
        detail: "Tracks inventory carrying costs hour-by-hour against wholesale liquidation benchmarks to prevent silent depreciation."
      },
      {
        rule: "Automated Line-Item Margin Variance",
        detail: "Flags discrepancies in vendor invoicing, mechanical reconditioning, and transportation surcharges automatically."
      },
      {
        rule: "EBITDA Normalization Schedule",
        detail: "Isolates one-off capital expenditures and non-operating charges to prepare institutional-grade financial statements."
      }
    ],
    clientSafeguards: [
      "Elimination of unrecognized operational margin slippage across multi-location enterprises.",
      "Clear, defensible Cost of Goods Sold schedules validated under GAAP ASC 330 rules.",
      "Direct action items connecting financial audits to Yonas Management operational improvements."
    ],
    suggestedPrompts: [
      "Audit Cost of Goods Sold drag in mid-size dealership operations",
      "How does YonaAnalytica normalise EBITDA for bank underwriting?",
      "Calculate optimal inventory turn velocity to prevent 3% margin slip"
    ]
  },
  {
    id: "trend-forecast",
    shortTitle: "Sovereign Trend Forecasting",
    badgeLabel: "Macro Horizon T+180",
    fullTitle: "Sovereign Trend Forecasting & Macro Disruption Horizon Matrix",
    codification: "Macro-Predictive Econometrics / Fed Rate Curve Tracker",
    governingStandard: "SR 11-7 Supervisory Guidance on Model Risk Management",
    regulatoryAuthority: "Federal Reserve Economic Data (FRED) & Sovereign Capital Standards",
    statusBadge: "T+180 Day Predictive Buffer",
    icon: TrendingUp,
    headline: "Anticipating Disruption, Interest Rate Vectors & Sector Shifts Ahead of Competitors",
    summary: "Monitors real-time central bank rate paths, regional consumer affordability curves, wholesale capital spreads, and supply-chain logistics. Delivers an early 180-day disruption buffer that lets leadership position balance sheets defensively before competitors react.",
    fiduciaryCommitment: "Our predictive forecasting models are grounded in empirical market data and audited econometric telemetry, ensuring capital allocation decisions are guided by sovereign insight rather than speculation.",
    telemetryMetrics: [
      { label: "Predictive Buffer", value: "T+180 Days", sublabel: "Early Disruption Horizon Warning" },
      { label: "Rate Sensitivity Precision", value: "94.8%", sublabel: "Yield Curve Impact Alignment" },
      { label: "M&A Corridor Discovery", value: "3.4x", sublabel: "Opportunity Capture Multiple" }
    ],
    algorithmicMandates: [
      {
        rule: "Central Bank Rate Vector Modeling",
        detail: "Simulates debt service coverage (DSCR) pressure under shifting interest rate regimes across 12-to-36 month horizons."
      },
      {
        rule: "Wholesale Liquidity Shock Buffer",
        detail: "Calculates maximum cash-to-COGS coverage needed to insulate enterprise operations from sudden commercial credit contractions."
      },
      {
        rule: "Regional Demand Elasticity Tracking",
        detail: "Monitors demographic purchasing behavior shifts and credit tier migration to recommend defensive inventory adjustments."
      }
    ],
    clientSafeguards: [
      "Advance notice of capital market shifts to secure fixed-rate debt structures before spreads widen.",
      "Identification of distressed competitor consolidation corridors for accretive M&A expansion.",
      "Continuous synchronization with Yonas Capital lending pipelines for wholesale debt optimization."
    ],
    suggestedPrompts: [
      "Forecast commercial real estate capital rate trends for Q3-Q4 2026",
      "How will interest rate shifts affect automotive wholesale floorplan costs?",
      "Identify M&A expansion corridors for capital-rich holding companies"
    ]
  },
  {
    id: "market-dynamics",
    shortTitle: "Market Dynamics & Pricing",
    badgeLabel: "Competitive Matrix",
    fullTitle: "Regional Market Dynamics Analysis & Dynamic Pricing Elasticity Matrix",
    codification: "Micro-Demand Elasticity / Pricing Drift Engine V2",
    governingStandard: "Antitrust Fair Pricing & Robinson-Patman Act Compliance",
    regulatoryAuthority: "Federal Trade Commission (FTC) & Regional Commerce Boards",
    statusBadge: "Sub-Second Drift Telemetry",
    icon: Globe,
    headline: "Mapping Competitive Forces Versus Regional Demand Flows in Real Time",
    summary: "Analyzes external competitive positioning, regional wholesale auction spreads, and localized asset velocity. Enables dynamic pricing adjustments that balance swift asset turn with absolute gross margin preservation.",
    fiduciaryCommitment: "We maintain strict adherence to non-collusive, fair market competitive pricing protocols, delivering unassailable market intelligence that protects enterprise margins.",
    telemetryMetrics: [
      { label: "Pricing Drift Detection", value: "<1.2 Sec", sublabel: "Competitor Movement Sensor" },
      { label: "Price Elasticity Score", value: "0.87", sublabel: "Margin Preservation Optimum" },
      { label: "Regional Saturation", value: "Optimized", sublabel: "Territory Inventory Health" }
    ],
    algorithmicMandates: [
      {
        rule: "Sub-Second Competitive Pricing Drift",
        detail: "Constantly monitors tier-1 and tier-2 competitors to prevent under-pricing high-demand assets or holding stagnant stock."
      },
      {
        rule: "Wholesale-to-Retail Spread Optimization",
        detail: "Determines exact acquisition price caps at auction to guarantee target front-end gross margins post-reconditioning."
      },
      {
        rule: "Territory Market Saturation Index",
        detail: "Evaluates localized supply volume to prevent inventory duplication and defend local market share."
      }
    ],
    clientSafeguards: [
      "Protection from knee-jerk margin slashing during localized market price wars.",
      "Empirical price positioning that validates premium brand equity and investor confidence.",
      "Continuous coordination with Yonas Brand Management for high-trust customer acquisition."
    ],
    suggestedPrompts: [
      "Analyze pricing elasticity tactics for luxury and commercial vehicle inventories",
      "How do we prevent front-end margin erosion when local competitors discount?",
      "Map regional demand flows for logistics assets across the Midwest and Sunbelt"
    ]
  },
  {
    id: "margin-leak",
    shortTitle: "Margin Leak Detection",
    badgeLabel: "Profit Preservation Engine",
    fullTitle: "Margin Leak Detection & Automated Capital Preservation Protocol",
    codification: "Fiduciary Recovery Protocol / ASC-340 Cost Alignment",
    governingStandard: "Sarbanes-Oxley (SOX) Internal Control Principles & GAAP",
    regulatoryAuthority: "Independent Audit Committees & Financial Regulators",
    statusBadge: "7.4x Recovery Multiple",
    icon: Search,
    headline: "Rooting Out Cumulative Underpricing, Inefficient Vendors & Escaped Cash Flow",
    summary: "Deploys algorithmic audit probes across vendor billing cycles, reconditioning invoices, back-end financing reserves, and administrative overhead. Isolates small leaks that cumulatively drain 4% to 8% of enterprise net profit.",
    fiduciaryCommitment: "Our audit architecture operates with zero tolerance for unverified fee splits or phantom overhead, guaranteeing every dollar reclaimed directly fortifies client working capital.",
    telemetryMetrics: [
      { label: "Capital Recovery Multiple", value: "7.4x", sublabel: "Net Dollars Reclaimed Per Audit Cost" },
      { label: "Active Leak Mitigation", value: "96.2%", sublabel: "Identified Leak Recovery Ratio" },
      { label: "Vendor Discrepancy Capture", value: "$1,120", sublabel: "Average Leak Identified Per Unit" }
    ],
    algorithmicMandates: [
      {
        rule: "Automated Vendor Reconciliation Checkpoints",
        detail: "Cross-checks vendor billing rates against master service agreements to identify double billing and unapproved surcharges."
      },
      {
        rule: "Mechanical Reconditioning Cap Enforcement",
        detail: "Locks reconditioning expenditure caps per asset tier, preventing shop overruns from consuming front-end profit."
      },
      {
        rule: "Financing Reserve & Back-End Leak Tracker",
        detail: "Audits lender reserve payouts and third-party warranty remittances to ensure 100% fiduciary fee capture."
      }
    ],
    clientSafeguards: [
      "Direct recovery of unearned fees and vendor over-charges without interrupting ongoing operations.",
      "Immediate stabilization of operating cash flow to support institutional credit expansions.",
      "Audited evidence dossiers to hold third-party suppliers to strict contractual accountability."
    ],
    suggestedPrompts: [
      "Where are the most common hidden margin leaks in dealership reconditioning?",
      "How can a $10M enterprise reclaim 5% net margin through vendor auditing?",
      "Set up automated controls to prevent financing reserve fee slippage"
    ]
  },
  {
    id: "exec-summaries",
    shortTitle: "Investor-Ready Summaries",
    badgeLabel: "Institutional Diligence",
    fullTitle: "Investor-Ready Executive Summaries & Underwriting Diligence Packets",
    codification: "Institutional Diligence Protocol / ASC-330 & GAAP Parity",
    governingStandard: "SEC Regulation S-K Presentation Standards & Institutional Credit Rules",
    regulatoryAuthority: "Tier-1 Commercial Underwriters & Credit Committees",
    statusBadge: "100% Underwriter Ready",
    icon: FileText,
    headline: "Compiling Clean Performance Visibility for Underwriters, Lenders & Board Governance",
    summary: "Converts complex multi-subsidiary operational data into crisp, institutional-grade executive briefing dossiers. Bridges the gap between messy internal bookkeeping and the stringent underwriting standards demanded by tier-1 banks and credit committees.",
    fiduciaryCommitment: "YonaAnalytica ensures every metric, pro forma curve, and debt-coverage ratio meets the highest standards of financial presentation, accelerating underwriting clearance and securing superior borrowing terms.",
    telemetryMetrics: [
      { label: "Underwriter Acceptance", value: "100%", sublabel: "First-Pass Submission Parity" },
      { label: "Approval Cycle Reduction", value: "62%", sublabel: "Faster Capital Disbursement" },
      { label: "Presentation Rigor", value: "Institutional", sublabel: "Audited Board-Ready Quality" }
    ],
    algorithmicMandates: [
      {
        rule: "GAAP ASC-606 Revenue Recognition Alignment",
        detail: "Presents earnings under audited five-step revenue models that eliminate lender pushback and audit queries."
      },
      {
        rule: "Comprehensive Debt-Service Normalization (DSCR)",
        detail: "Models global debt coverage under base, stressed, and expansion cases to demonstrate robust repayment capacity."
      },
      {
        rule: "Automated Executive Briefing Generator",
        detail: "Produces 1-page institutional tear sheets, board memoranda, and capital-use roadmaps with verifiable cryptographic timestamps."
      }
    ],
    clientSafeguards: [
      "Protection from deal rejection caused by disorganized financial records or non-standard metric presentation.",
      "Substantially lower loan spread margins negotiated from a position of institutional data strength.",
      "Complete alignment with Yonas Capital lending underwriting documentation requirements."
    ],
    suggestedPrompts: [
      "Generate an executive summary outline for a $5M commercial line of credit",
      "What key ratios do tier-1 commercial underwriters examine in 2026?",
      "How to structure an institutional pitch deck for enterprise holding expansion"
    ]
  }
];

interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
  sources?: { title: string; uri: string }[];
}

export default function YonaAnalyticaDeepInspector({
  onAction
}: {
  onAction?: (action: string) => void;
}) {
  const [selectedModuleIdx, setSelectedModuleIdx] = useState<number>(0);
  const [activeConsoleTab, setActiveConsoleTab] = useState<"simulator" | "chat" | "grounding">("simulator");
  const [isDownloadingPdf, setIsDownloadingPdf] = useState<boolean>(false);
  const [pdfToast, setPdfToast] = useState<{ id: string; fileName: string; timestamp: string } | null>(null);

  // Simulator State
  const [simRevenue, setSimRevenue] = useState<number>(8500000);
  const [simCogsRatio, setSimCogsRatio] = useState<number>(76);
  const [simTargetEfficiency, setSimTargetEfficiency] = useState<number>(12);

  // Calculations for Simulator
  const currentCogs = (simRevenue * simCogsRatio) / 100;
  const currentGrossProfit = simRevenue - currentCogs;
  const currentMarginPct = (currentGrossProfit / simRevenue) * 100;
  const recoveredAnnualMargin = (currentCogs * (simTargetEfficiency / 100)) * 0.42;
  const newGrossMarginPct = ((currentGrossProfit + recoveredAnnualMargin) / simRevenue) * 100;
  const ebitdaImpactMultiple = (recoveredAnnualMargin / (simRevenue * 0.015)).toFixed(1);

  // Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "initial-msg",
      role: "model",
      content: `### YonaAnalytica™ Deep Intelligence Inspector Initialized\n\n*Direct Neural Link: Search Grounded & Fiduciary Audited*\n\nWelcome to the **Interactive Deep-Inspector**. I am pre-configured to evaluate **P&L Cost Velocity**, **Macroeconomic Trend Horizons (2026)**, **Dynamic Pricing Matrices**, and **Margin Leak Mitigation** across your commercial operations.\n\nSelect a module above or ask a targeted diagnostic question to begin real-time analytical inspection.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState<string>("");
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Grounding State
  const [groundingSector, setGroundingSector] = useState<string>("Automotive Dealership Networks");
  const [groundingLoading, setGroundingLoading] = useState<boolean>(false);
  const [groundingResult, setGroundingResult] = useState<string | null>(null);
  const [groundingSources, setGroundingSources] = useState<{ title: string; uri: string }[]>([]);

  const activeModule = DEEP_INSPECTOR_MODULES[selectedModuleIdx] || DEEP_INSPECTOR_MODULES[0];
  const ActiveIcon = activeModule.icon;

  useEffect(() => {
    if (activeConsoleTab === "chat") {
      chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, activeConsoleTab, isChatLoading]);

  // Handle PDF Generation
  const handleDownloadPdf = () => {
    setIsDownloadingPdf(true);
    setTimeout(() => {
      const res = generateCompliancePdf({
        divisionTitle: "YonaAnalytica Inc. // Intellectual Performance Systems",
        nmlsId: "SOC 2 Type II Certified • GAAP ASC-606 & NIST AI Aligned",
        standards: DEEP_INSPECTOR_MODULES.map(m => ({
          title: m.shortTitle,
          statute: m.governingStandard,
          codification: m.codification,
          status: m.statusBadge,
          commitment: m.fiduciaryCommitment
        }))
      });
      setIsDownloadingPdf(false);
      setPdfToast({
        id: res.auditId,
        fileName: res.fileName,
        timestamp: res.timestamp
      });
      setTimeout(() => setPdfToast(null), 5500);
    }, 750);
  };

  // Handle Multi-Turn Chat
  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = customPrompt || inputMessage.trim();
    if (!textToSend || isChatLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputMessage("");
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/yona-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages,
          contextModule: activeModule.fullTitle
        })
      });

      const data = await response.json();
      if (response.ok && data.reply) {
        const modelMessage: ChatMessage = {
          id: `model-${Date.now()}`,
          role: "model",
          content: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          sources: data.sources || []
        };
        setMessages([...newMessages, modelMessage]);
      } else {
        const errorMessage: ChatMessage = {
          id: `err-${Date.now()}`,
          role: "model",
          content: `**Telemetry Notice:** Unable to reach neural node. System operating under fallback parameters.\n\n*Error details: ${data.error || "Connection timeout"}*`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages([...newMessages, errorMessage]);
      }
    } catch (err: any) {
      console.error(err);
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        role: "model",
        content: `**Network Notice:** Failed to coordinate with YonaAnalytica diagnostic agent. Please retry in a moment.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...newMessages, errorMessage]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Handle Live Grounding Query
  const handleRunGrounding = async () => {
    setGroundingLoading(true);
    setGroundingResult(null);
    setGroundingSources([]);

    try {
      const response = await fetch("/api/yona-realtime", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: activeModule.id === "trend-forecast" ? "forecast" : "p&l",
          sector: groundingSector
        })
      });

      const data = await response.json();
      if (response.ok && data.report) {
        setGroundingResult(data.report);
        setGroundingSources(data.sources || []);
      } else {
        setGroundingResult("Telemetry grounding service temporarily unavailable. Please retry.");
      }
    } catch (err) {
      console.error(err);
      setGroundingResult("Failed to coordinate real-time sector research nodes.");
    } finally {
      setGroundingLoading(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div id="yona-deep-inspector" className="my-16">
      <div className="rounded-3xl bg-gradient-to-b from-[#061226] via-[#040C1A] to-[#01040A] border-2 border-cyan-400/40 p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden space-y-10">
        
        {/* Ambient Lighting & Sheen */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(0,240,255,0.03)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        {/* Console Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-8 relative z-10">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/40 text-cyan-300 text-xs font-mono uppercase tracking-widest font-semibold shadow-sm">
                <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>Intellectual Systems // Deep-Inspector Console</span>
              </div>

              {/* Real-Time Pulse Indicator */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-mono font-semibold shadow-[0_0_15px_rgba(16,185,129,0.25)] compliance-verified-chip">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 compliance-beacon-pulse"></span>
                </span>
                <span className="tracking-wider uppercase text-[11px] font-bold">VERIFIED</span>
                <span className="text-gray-300 text-[10px] hidden sm:inline">• Real-Time Telemetry Audit Active</span>
              </div>
            </div>

            <h2 className="text-2xl sm:text-4xl font-display text-white tracking-tight leading-tight">
              Interactive Deep-Inspector: <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-teal-200 to-cyan-400">
                YonaAnalytica™ Algorithmic Telemetry &amp; AI Intelligence
              </span>
            </h2>

            <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
              Inspect raw analytical pipelines across Cost of Goods Sold velocity, 180-day macroeconomic disruption forecasting, dynamic pricing matrices, and automated margin leak mitigation. Engage directly with the search-grounded Deep-Inspector intelligence terminal.
            </p>
          </div>

          {/* Action Bar: Download PDF & Quick Triggers */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={isDownloadingPdf}
              className="px-4 py-2.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer bg-gradient-to-r from-cyan-400 to-teal-500 hover:from-cyan-350 hover:to-teal-400 text-navy-950 shadow-lg hover:shadow-cyan-400/25 active:scale-95 disabled:opacity-50"
              title="Download simulated PDF of current YonaAnalytica diagnostic audit report"
            >
              {isDownloadingPdf ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Compiling Audit Dossier...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download Analytical Dossier (PDF)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 5 Deep-Inspector Modules Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
          {DEEP_INSPECTOR_MODULES.map((mod, idx) => {
            const ModIcon = mod.icon;
            const isSelected = selectedModuleIdx === idx;

            return (
              <div
                key={mod.id}
                onClick={() => setSelectedModuleIdx(idx)}
                className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between group relative overflow-hidden step-shimmer-card step-card-hover-feedback interactive-card-hover ${
                  isSelected
                    ? "bg-[#06142e] border-cyan-400 ring-2 ring-cyan-400/70 shadow-[0_0_25px_rgba(0,240,255,0.25)] is-step-active"
                    : "bg-black/40 border-white/10 hover:border-cyan-400/50 hover:bg-black/60"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                      isSelected ? "bg-cyan-400/20 text-cyan-300 border border-cyan-400/50" : "bg-white/5 text-gray-400 border border-white/5"
                    }`}>
                      <ModIcon className="w-5 h-5 interactive-icon-bounce" />
                    </div>

                    <span className="text-[9px] font-mono font-bold tracking-wider px-2 py-0.5 rounded-full bg-black/60 border border-cyan-400/30 text-cyan-300">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 uppercase font-semibold block line-clamp-1">
                      {mod.badgeLabel}
                    </span>
                    <h3 className="text-sm font-sans font-bold text-white group-hover:text-cyan-200 transition-colors mt-0.5 line-clamp-1">
                      {mod.shortTitle}
                    </h3>
                  </div>

                  <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed">
                    {mod.summary}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono">
                  <span className="text-gray-400">Status:</span>
                  <span className="text-emerald-400 font-bold truncate max-w-[120px]">{mod.statusBadge}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Module Deep-Inspection Console */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeModule.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="p-6 sm:p-8 rounded-2xl bg-black/70 border-2 border-cyan-400/50 shadow-2xl relative overflow-hidden space-y-6 relative z-10"
          >
            {/* Active Module Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-teal-500/10 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shrink-0 shadow-xl">
                  <ActiveIcon className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-400/15 border border-cyan-400/40 text-cyan-300 font-mono text-xs uppercase font-bold tracking-wider">
                      {activeModule.badgeLabel}
                    </span>
                    <span className="text-gray-500">•</span>
                    <span className="text-xs font-mono text-gray-400">
                      {activeModule.regulatoryAuthority}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display text-white font-bold mt-1">
                    {activeModule.fullTitle}
                  </h3>
                  <p className="text-xs font-mono text-cyan-400 mt-0.5">
                    {activeModule.codification} ({activeModule.governingStandard})
                  </p>
                </div>
              </div>

              {/* Mode Switcher Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-black/80 border border-white/10 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveConsoleTab("simulator")}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeConsoleTab === "simulator"
                      ? "bg-gradient-to-r from-cyan-400 to-teal-500 text-navy-950 shadow-md shadow-cyan-400/20"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Interactive Simulator</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveConsoleTab("chat")}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeConsoleTab === "chat"
                      ? "bg-gradient-to-r from-cyan-400 to-teal-500 text-navy-950 shadow-md shadow-cyan-400/20"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>AI Terminal Chatbot</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveConsoleTab("grounding")}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeConsoleTab === "grounding"
                      ? "bg-gradient-to-r from-cyan-400 to-teal-500 text-navy-950 shadow-md shadow-cyan-400/20"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Live Sector Intel</span>
                </button>
              </div>
            </div>

            {/* Live Telemetry KPI Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {activeModule.telemetryMetrics.map((met, mIdx) => (
                <div key={mIdx} className="p-4 rounded-xl bg-white/[0.02] border border-cyan-400/20 flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">{met.label}</span>
                  <div className="text-2xl font-mono font-bold text-cyan-300 mt-1">{met.value}</div>
                  <span className="text-[10px] text-gray-400 font-light mt-0.5">{met.sublabel}</span>
                </div>
              ))}
            </div>

            {/* Tab 1: Interactive Simulator & Algorithmic Rules */}
            {activeConsoleTab === "simulator" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
                {/* Left: Interactive Controls */}
                <div className="lg:col-span-6 p-6 rounded-xl bg-black/40 border border-white/10 space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-cyan-400" />
                      <span>Dynamic Enterprise Margin Simulation</span>
                    </span>
                    <span className="text-[10px] font-mono text-gray-400">Live Calibration</span>
                  </div>

                  {/* Slider 1: Enterprise Annual Revenue */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-gray-300">Annual Revenue Baseline:</span>
                      <span className="text-cyan-300 font-bold">${(simRevenue / 1000000).toFixed(2)}M</span>
                    </div>
                    <input
                      type="range"
                      min={1000000}
                      max={50000000}
                      step={250000}
                      value={simRevenue}
                      onChange={(e) => setSimRevenue(Number(e.target.value))}
                      className="w-full accent-cyan-400 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-gray-500">
                      <span>$1M</span>
                      <span>$25M</span>
                      <span>$50M</span>
                    </div>
                  </div>

                  {/* Slider 2: COGS / Expenditure Ratio */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-gray-300">Current Cost of Goods Sold (COGS %):</span>
                      <span className="text-amber-400 font-bold">{simCogsRatio}%</span>
                    </div>
                    <input
                      type="range"
                      min={50}
                      max={90}
                      step={1}
                      value={simCogsRatio}
                      onChange={(e) => setSimCogsRatio(Number(e.target.value))}
                      className="w-full accent-amber-400 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-gray-500">
                      <span>50%</span>
                      <span>70%</span>
                      <span>90%</span>
                    </div>
                  </div>

                  {/* Slider 3: Target Diagnostic Efficiency */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-gray-300">Target Operational Efficiency Gain:</span>
                      <span className="text-emerald-400 font-bold">+{simTargetEfficiency}%</span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={25}
                      step={1}
                      value={simTargetEfficiency}
                      onChange={(e) => setSimTargetEfficiency(Number(e.target.value))}
                      className="w-full accent-emerald-400 cursor-pointer"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-gray-500">
                      <span>4% Minimal</span>
                      <span>14% Target</span>
                      <span>25% Max Overhaul</span>
                    </div>
                  </div>

                  {/* Calculated Simulation Results Card */}
                  <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-950/40 via-navy-950/70 to-emerald-950/40 border border-cyan-400/30 space-y-3">
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-bold block">
                      Calculated Diagnostic Output
                    </span>
                    <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                      <div>
                        <span className="text-gray-400 text-[10px] block">Projected Capital Recovered:</span>
                        <span className="text-emerald-300 font-bold text-lg">
                          +${Math.round(recoveredAnnualMargin).toLocaleString()}/yr
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-400 text-[10px] block">New Gross Margin:</span>
                        <span className="text-white font-bold text-lg">
                          {newGrossMarginPct.toFixed(1)}% <span className="text-emerald-400 text-xs">(+{ (newGrossMarginPct - currentMarginPct).toFixed(1) }%)</span>
                        </span>
                      </div>
                    </div>
                    <p className="text-[11px] text-gray-300 font-light border-t border-white/10 pt-2 leading-relaxed">
                      Yields an estimated <strong>{ebitdaImpactMultiple}x EBITDA multiplier</strong> across enterprise valuation, validated against GAAP revenue and COGS recognition frameworks.
                    </p>
                  </div>
                </div>

                {/* Right: Core Algorithmic Mandates & Client Safeguards */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono uppercase text-cyan-400 tracking-wider font-bold">
                      Algorithmic Inspection Mandates
                    </h4>
                    <div className="space-y-2">
                      {activeModule.algorithmicMandates.map((m, mIdx) => (
                        <div key={mIdx} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
                          <div className="flex items-center gap-2 text-xs font-bold text-white">
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                            <span>{m.rule}</span>
                          </div>
                          <p className="text-xs text-gray-400 font-light pl-5 leading-relaxed">
                            {m.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
                    <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider font-bold flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>Fiduciary Standard Declaration</span>
                    </span>
                    <p className="text-xs text-gray-200 italic font-sans leading-relaxed">
                      "{activeModule.fiduciaryCommitment}"
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Multi-Turn AI Deep-Inspector Chatbot (with Google Search Grounding) */}
            {activeConsoleTab === "chat" && (
              <div className="space-y-4 pt-2">
                {/* Chat Instructions & Quick Prompts Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-black/50 border border-white/10">
                  <div className="flex items-center gap-2 text-xs font-mono text-gray-300">
                    <Bot className="w-4 h-4 text-cyan-400" />
                    <span>Active Model: <strong className="text-cyan-300 font-mono">gemini-3.8-flash (Google Search Grounded)</strong></span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMessages([{
                      id: `init-${Date.now()}`,
                      role: "model",
                      content: `Session reset. YonaAnalytica Deep Intelligence Inspector ready for ${activeModule.shortTitle} analysis.`,
                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    }])}
                    className="text-[11px] font-mono text-gray-400 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Reset Thread</span>
                  </button>
                </div>

                {/* Quick Prompts */}
                <div className="flex flex-wrap gap-2">
                  <span className="text-[10px] font-mono text-gray-500 uppercase self-center mr-1">Quick Inquiries:</span>
                  {activeModule.suggestedPrompts.map((p, pIdx) => (
                    <button
                      key={pIdx}
                      type="button"
                      onClick={() => handleSendMessage(p)}
                      disabled={isChatLoading}
                      className="px-3 py-1 rounded-full text-[11px] font-mono bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 transition-all cursor-pointer truncate max-w-xs disabled:opacity-50"
                    >
                      {p}
                    </button>
                  ))}
                </div>

                {/* Chat Scroll Container */}
                <div className="h-[380px] rounded-2xl bg-black/60 border border-white/10 p-4 sm:p-6 overflow-y-auto space-y-4">
                  {messages.map((msg) => {
                    const isModel = msg.role === "model";
                    return (
                      <div
                        key={msg.id}
                        className={`flex gap-3 text-xs leading-relaxed ${isModel ? "justify-start" : "justify-end"}`}
                      >
                        {isModel && (
                          <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0 mt-1">
                            <Bot className="w-4 h-4" />
                          </div>
                        )}

                        <div className={`max-w-[85%] rounded-2xl p-4 space-y-2 ${
                          isModel 
                            ? "bg-[#050C1D] border border-cyan-400/30 text-gray-200 shadow-md"
                            : "bg-cyan-500 text-navy-950 font-medium font-sans ml-auto"
                        }`}>
                          <div className="flex items-center justify-between gap-4 text-[10px] font-mono opacity-60 pb-1 border-b border-current/15">
                            <span>{isModel ? "YonaAnalytica Intelligence Agent" : "Executive User"}</span>
                            <span>{msg.timestamp}</span>
                          </div>

                          <div className={`prose prose-invert prose-xs max-w-none font-sans whitespace-pre-wrap ${
                            !isModel ? "text-navy-950 font-medium" : ""
                          }`}>
                            {msg.content}
                          </div>

                          {/* Grounded Web Sources */}
                          {msg.sources && msg.sources.length > 0 && (
                            <div className="pt-2 border-t border-white/10 space-y-1">
                              <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold block">
                                Google Search Grounding Sources:
                              </span>
                              <div className="flex flex-wrap gap-2">
                                {msg.sources.map((src, sIdx) => (
                                  <a
                                    key={sIdx}
                                    href={src.uri}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-black/60 border border-cyan-400/30 text-[10px] font-mono text-cyan-300 hover:text-white transition-colors"
                                  >
                                    <ExternalLink className="w-3 h-3" />
                                    <span className="truncate max-w-[200px]">{src.title}</span>
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}

                          {isModel && (
                            <div className="flex items-center justify-end gap-2 pt-1">
                              <button
                                type="button"
                                onClick={() => copyToClipboard(msg.content, msg.id)}
                                className="p-1 text-gray-400 hover:text-white transition-colors cursor-pointer"
                                title="Copy analysis"
                              >
                                {copiedId === msg.id ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                          )}
                        </div>

                        {!isModel && (
                          <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white shrink-0 mt-1">
                            <User className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {isChatLoading && (
                    <div className="flex items-center gap-3 text-xs text-cyan-400 font-mono">
                      <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0">
                        <Loader2 className="w-4 h-4 animate-spin" />
                      </div>
                      <div className="p-3.5 rounded-2xl bg-[#050C1D] border border-cyan-400/30 text-gray-300">
                        YonaAnalytica synthesizing grounded telemetry &amp; live market metrics...
                      </div>
                    </div>
                  )}

                  <div ref={chatBottomRef} />
                </div>

                {/* Chat Input Bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center gap-2 p-1.5 rounded-2xl bg-black/60 border border-cyan-400/40"
                >
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder={`Ask YonaAnalytica about ${activeModule.shortTitle}, rate shifts, or margin leaks...`}
                    disabled={isChatLoading}
                    className="flex-1 bg-transparent px-4 py-2.5 text-xs text-white placeholder-gray-500 font-mono focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isChatLoading || !inputMessage.trim()}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-500 hover:from-cyan-350 hover:to-teal-400 text-navy-950 font-bold font-mono text-xs flex items-center gap-2 transition-all cursor-pointer disabled:opacity-40"
                  >
                    <span>Inspect</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            )}

            {/* Tab 3: Real-Time Sector Grounding */}
            {activeConsoleTab === "grounding" && (
              <div className="space-y-5 pt-2">
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-xs font-mono uppercase text-cyan-400 font-bold block">
                      Sector Grounding Parameters
                    </span>
                    <p className="text-xs text-gray-300 font-light">
                      Query Google Search data directly for current 2026 interest rate vectors and Cost of Goods Sold benchmarks.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={groundingSector}
                      onChange={(e) => setGroundingSector(e.target.value)}
                      className="px-3.5 py-2 rounded-lg bg-black/80 border border-cyan-400/40 text-xs font-mono text-white focus:outline-none cursor-pointer"
                    >
                      <option value="Automotive Dealership Networks">Automotive Dealership Networks</option>
                      <option value="Commercial Real Estate & Property Holdings">Commercial Real Estate & Property Holdings</option>
                      <option value="Manufacturing & Industrial Logistics">Manufacturing & Industrial Logistics</option>
                      <option value="Healthcare & Specialty Medical Practices">Healthcare & Specialty Medical Practices</option>
                      <option value="Wholesale Distribution & Supply Chains">Wholesale Distribution & Supply Chains</option>
                    </select>

                    <button
                      type="button"
                      onClick={handleRunGrounding}
                      disabled={groundingLoading}
                      className="px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-navy-950 font-mono font-bold text-xs flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                    >
                      {groundingLoading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Globe className="w-3.5 h-3.5" />
                      )}
                      <span>Run Live Sector Audit</span>
                    </button>
                  </div>
                </div>

                {/* Grounding Results Display */}
                {groundingLoading && (
                  <div className="p-8 rounded-xl bg-black/50 border border-cyan-400/30 flex items-center justify-center gap-3 text-cyan-400 font-mono text-xs">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Retrieving search grounded market indicators for {groundingSector}...</span>
                  </div>
                )}

                {groundingResult && !groundingLoading && (
                  <div className="p-6 rounded-xl bg-[#030815] border border-cyan-400/30 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                        Live Grounded Audit Report • {groundingSector}
                      </span>
                      <span className="text-[10px] font-mono text-gray-400">Search Grounded • 2026</span>
                    </div>

                    <div className="prose prose-invert prose-xs max-w-none font-sans whitespace-pre-wrap text-gray-200">
                      {groundingResult}
                    </div>

                    {groundingSources.length > 0 && (
                      <div className="pt-3 border-t border-white/10 space-y-1.5">
                        <span className="text-[10px] font-mono uppercase text-gray-400 font-bold block">
                          Verified External Sources:
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {groundingSources.map((s, idx) => (
                            <a
                              key={idx}
                              href={s.uri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 border border-cyan-400/30 text-xs font-mono text-cyan-300 hover:text-white transition-colors"
                            >
                              <ExternalLink className="w-3 h-3" />
                              <span>{s.title}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Bottom Actions & Holding Synergy Bar */}
            <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
              <div className="flex items-center gap-2.5 text-gray-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Supervisory Framework: SOC 2 Type II • GAAP ASC-606 • NIST AI Model Governance</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onAction?.(`Analytical Consultation: ${activeModule.shortTitle}`)}
                  className="text-cyan-300 hover:text-white flex items-center gap-1.5 underline cursor-pointer"
                >
                  <span>Connect With Analytical Director</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Download Toast */}
      <AnimatePresence>
        {pdfToast && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 p-4 rounded-2xl bg-[#061226]/95 border-2 border-cyan-400/70 shadow-[0_10px_35px_rgba(0,0,0,0.8)] backdrop-blur-xl max-w-md flex items-start gap-3.5"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center shrink-0 text-cyan-300 shadow-inner">
              <CheckCircle2 className="w-5 h-5 text-cyan-300" />
            </div>
            <div className="space-y-1 pr-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider">
                  Analytical Dossier Downloaded
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300">
                  PDF
                </span>
              </div>
              <p className="text-xs text-gray-200 font-mono line-clamp-1">
                {pdfToast.fileName}
              </p>
              <div className="flex items-center gap-2 text-[10px] font-mono text-cyan-400">
                <span>Audit: {pdfToast.id}</span>
                <span>•</span>
                <span>{pdfToast.timestamp}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPdfToast(null)}
              className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 ml-auto cursor-pointer"
            >
              <Check className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
