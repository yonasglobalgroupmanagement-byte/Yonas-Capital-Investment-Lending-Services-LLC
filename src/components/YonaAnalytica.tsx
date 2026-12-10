import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ARCHETYPES } from "../data";
import { BusinessArchetype } from "../types";
import { 
  Cpu, 
  Terminal, 
  Sparkles, 
  Loader2, 
  ArrowUpRight, 
  BarChart3, 
  TrendingUp, 
  AlertCircle, 
  Search, 
  Globe, 
  ExternalLink,
  ShieldAlert,
  CheckCircle2,
  FileText,
  Milestone,
  Lightbulb,
  Cpu as AIForceIcon,
  ArrowRight,
  Zap,
  ShieldCheck,
  Lock,
  Activity,
  X,
  Mic,
  MicOff
} from "lucide-react";
import ExecutiveInquiryAccordion from "./ExecutiveInquiryAccordion";
import StepProgressIndicator, { StepItem } from "./StepProgressIndicator";
import SuccessMetricsSection, { SuccessMetricKPI } from "./SuccessMetricsSection";
import ComplianceRegulatorySection, { RegulatoryStandardItem } from "./ComplianceRegulatorySection";
import YonaAnalyticaDeepInspector from "./YonaAnalyticaDeepInspector";
import MarketInsightsWidget from "./MarketInsightsWidget";

// Strategic Focus Areas Data matching provided user content exactly
const DIAGNOSTIC_FOCUS_AREAS = [
  {
    id: "pl-audits",
    title: "P&L Operational Audits",
    badge: "Operational Health",
    isAiCapable: true,
    aiType: "p&l" as const,
    icon: BarChart3,
    tagline: "Uncovering the Story Behind the Numbers & Monitoring COGS",
    quote: "Our P&L audit process helps clients see where money is being created, where it is being lost, and where profit is being restricted.",
    description: "YonaAnalytica Inc. performs deep profit and loss operational audits by reviewing revenue activity, cost of goods sold, gross profit, net margin behavior, expense patterns, inventory cost pressure, finance charges, vendor costs, reconditioning expenses, payroll load, marketing spend, and recurring operating obligations. Our system is designed to diagnostic-track Cost of Goods Sold versus targeted corporate velocity thresholds, allowing clients to identify whether their business is operating at the speed and margin level needed to meet growth objectives.",
    results: "YonaAnalytica Inc. has helped clients identify margin leaks, unnecessary cost pressure, underperforming inventory, inefficient expense patterns, and areas where operational spending was reducing profitability. For dealership and enterprise clients, these audits have helped improve pricing discipline, reduce avoidable losses, evaluate cost structure, and create clearer executive summaries for ownership and investor review. By turning financial data into practical action items, we help clients make better decisions about inventory, vendor costs, advertising spend, lending strategy, operational expenses, and growth planning.",
    metricLabel: "Cost-to-Velocity Alignment",
    metricValue: "99.4% Calculated Accuracy"
  },
  {
    id: "trend-forecasting",
    title: "Sovereign Trend Forecasting",
    badge: "Macro Analytics",
    isAiCapable: true,
    aiType: "forecast" as const,
    icon: TrendingUp,
    tagline: "Anticipating Disruption & Pricing Shifts Ahead of the Curve",
    quote: "Detect macroeconomic and industry-specific trends before they disrupt active commercial pipelines.",
    description: "YonaAnalytica Inc. helps clients detect macroeconomic and industry-specific trends before they disrupt active commercial pipelines. Our trend forecasting approach evaluates market movement, consumer behavior, lending conditions, inventory pressure, interest rate sensitivity, regional demand, competition trends, pricing shifts, and economic risk indicators. This allows clients to prepare for market changes instead of reacting too late.",
    industryDetails: "For dealerships, this can include vehicle demand forecasting, pricing trend analysis, financing environment changes, lender appetite, inventory mix strategy, auction movement, customer affordability trends, and competitive market positioning. For enterprise clients, this may include capital market shifts, lending environment changes, commercial expansion timing, investment risk, working capital pressure, and sector-specific opportunities.",
    results: "YonaAnalytica Inc. has helped clients gain critical market visibility by identifying trends that affect sales, financing, inventory planning, capital access, and competitive positioning. These insights have helped clients stay ahead of market pressure, adjust strategy earlier, protect margins, and identify opportunities before competitors react. Through sovereign trend forecasting, clients have been able to make more informed decisions regarding inventory purchasing, pricing adjustments, capital planning, lending strategy, expansion timing, and risk management.",
    metricLabel: "Market Disruption Buffer",
    metricValue: "T+180 Day Horizon"
  },
  {
    id: "market-dynamics",
    title: "Market Dynamics Analysis",
    badge: "Competitive Force Matrix",
    isAiCapable: false,
    icon: Globe,
    tagline: "Mapping Competitive Forces Versus Regional Demand Flows",
    quote: "Remain strategically positioned instead of operating blindly in changing market conditions.",
    description: "YonaAnalytica Inc. analyzes external market conditions and internal business performance to help clients understand how market forces directly impact revenue, margins, customer behavior, and growth opportunities. This includes reviewing competitor activity, pricing movement, regional demand, asset performance, lender behavior, inventory availability, and consumer purchasing trends.",
    results: "YonaAnalytica Inc. has helped clients use market intelligence to improve competitiveness, adjust pricing more accurately, identify better acquisition opportunities, and respond faster to shifts in customer demand. This has helped clients remain strategically positioned instead of operating blindly in changing market conditions.",
    metricLabel: "Regional Competitiveness Index",
    metricValue: "Optimized Positioning"
  },
  {
    id: "margin-leak",
    title: "Margin Leak Detection",
    badge: "Profit Preservation",
    isAiCapable: false,
    icon: Search,
    tagline: "Rooting Out Cumulative Underpricing & Escaped Cash Flow",
    quote: "Margin leaks are often small individually but significant when accumulated over time.",
    description: "YonaAnalytica Inc. helps clients identify hidden financial leakage across operations, including cost overruns, underpriced assets, inefficient vendor relationships, unnecessary expenses, poor inventory turn, weak financing structure, missed backend opportunities, and inconsistent pricing discipline.",
    results: "YonaAnalytica Inc. has helped clients uncover areas where profit was being reduced without clear visibility. By identifying unnecessary expense patterns, operational inefficiencies, and underperforming revenue channels, clients have been able to improve profitability, strengthen decision-making, and better protect working capital.",
    metricLabel: "Leak Recovery Alignment",
    metricValue: "96.2% Active Mitigation"
  },
  {
    id: "executive-summaries",
    title: "Investor-Ready Executive Summaries",
    badge: "Stakeholder Reports",
    isAiCapable: false,
    icon: FileText,
    tagline: "Compiling Clean Performance Visibility for Underwriters & Lenders",
    quote: "The goal is to make business intelligence easy to understand, easy to present, and easy to act on.",
    description: "YonaAnalytica Inc. converts complex data into clear, professional, investor-ready summaries. These summaries help ownership, lenders, investors, partners, and executive teams quickly understand business performance, risk exposure, operational strengths, capital needs, and growth opportunities.",
    results: "YonaAnalytica Inc. has helped clients present their business more professionally to stakeholders by organizing financial and operational data into clear executive summaries. This has helped clients communicate more effectively with lenders, investors, ownership teams, vendors, and strategic partners.",
    metricLabel: "Pitch & Underwriter Readiness",
    metricValue: "Compliant Decking Grade A"
  },
  {
    id: "expansion-routing",
    title: "Expansion Routing",
    badge: "Strategic Roadmap",
    isAiCapable: false,
    icon: Milestone,
    tagline: "Aligning Financial Feasibility Maps to Minimize Expansion Waste",
    quote: "Avoid expansion decisions based only on emotion or incomplete information.",
    description: "YonaAnalytica Inc. helps clients chart direct routing paths for expansion by identifying where growth is most realistic, which areas require operational improvement, what capital is needed, and what risks must be addressed before scaling. Expansion routing connects data, financial position, operational readiness, market opportunity, and execution strategy into one practical growth pathway.",
    results: "YonaAnalytica Inc. has helped clients evaluate whether they are ready to expand, where capital should be deployed, what markets or products may present stronger opportunity, and what operational gaps need to be corrected before scaling. This has supported smarter growth planning and helped clients avoid expansion decisions based only on emotion.",
    metricLabel: "Scale Viability Rating",
    metricValue: "A-Tier Feasibility Mapping"
  }
];

const ANALYTICA_START_STEPS: StepItem[] = [
  {
    step: 1,
    phase: "Phase I: Telemetry Ingestion",
    title: "Financial Ledger & P&L Telemetry Sync",
    description: "Secure ingestion of historical profit and loss ledgers, COGS cost centers, inventory aging data, and departmental expense accounts.",
    timeline: "24 Hours",
    completionPercentage: 33,
    statusBadge: "Data Connected",
    clarityInsight: "Establishes a unified data baseline across all accounting software and inventory systems to eliminate operational blind spots.",
    deliverables: ["P&L Ingestion Pipeline", "COGS Variance Baseline", "Historical Cost Profile"],
    icon: Terminal
  },
  {
    step: 2,
    phase: "Phase II: AI Diagnostic Scan",
    title: "Algorithmic Margin Leak & Cost Pressure Scan",
    description: "Execution of predictive machine learning models to detect hidden profit leakages, unit-cost discrepancies, and customer churn drivers.",
    timeline: "48-72 Hours",
    completionPercentage: 66,
    statusBadge: "Deep Analysis",
    clarityInsight: "Pins exact cost overruns in vendor pricing, dealership reconditioning, and customer acquisition to recover lost margin.",
    deliverables: ["Margin Leak Heatmap", "Expense Pressure Deconstruction", "99.4% Predictive Accuracy Score"],
    icon: Cpu
  },
  {
    step: 3,
    phase: "Phase III: Executive Execution",
    title: "Executive Action Matrix & Dynamic Trend Telemetry",
    description: "Delivery of the investor-ready Executive Action Matrix with clear tactical priorities, real-time dashboards, and profit optimization paths.",
    timeline: "5-7 Days",
    completionPercentage: 100,
    statusBadge: "Optimized Matrix",
    clarityInsight: "Provides business leadership with verifiable, real-time decision clarity to permanently protect gross and net margins.",
    deliverables: ["Executive Action Directive Matrix", "Dynamic Forecasting Feed", "Margin Recovery Playbook"],
    icon: TrendingUp
  }
];

interface YonaAnalyticaProps {
  onAction?: (serviceName: string) => void;
}

export default function YonaAnalytica({ onAction }: YonaAnalyticaProps = {}) {
  const [activeTab, setActiveTab] = useState<string>("pl-audits");
  const [activeMode, setActiveMode] = useState<"profiler" | "realtime">("profiler");
  const [showDossierModal, setShowDossierModal] = useState<boolean>(false);
  const [headerViewMode, setHeaderViewMode] = useState<"telemetry" | "capabilities" | "standards">("telemetry");

  // Enterprise Strategy Profiler States
  const [companyName, setCompanyName] = useState("");
  const [industry, setIndustry] = useState("Automotive Dealership & Logistics");
  const [revenueRange, setRevenueRange] = useState("$2.5M - $5M");
  const [cogsVal, setCogsVal] = useState("");
  const [challenge, setChallenge] = useState("");
  const [goal, setGoal] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [reportsDeck, setReportsDeck] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Real-Time Grounding States
  const [realtimeIndustry, setRealtimeIndustry] = useState("Automotive Dealership & Logistics");
  const [realtimeType, setRealtimeType] = useState<"p&l" | "forecast">("p&l");
  const [realtimeLoading, setRealtimeLoading] = useState(false);
  const [realtimeResult, setRealtimeResult] = useState<string | null>(null);
  const [realtimeSources, setRealtimeSources] = useState<Array<{ title: string; uri: string }>>([]);
  const [realtimeError, setRealtimeError] = useState<string | null>(null);
  const [isQuotaProtected, setIsQuotaProtected] = useState(false);
  const [isVoiceListening, setIsVoiceListening] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);

  const toggleSectorVoice = () => {
    const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) {
      setVoiceNotice("Speech Recognition is not supported on this browser. Please type the sector name.");
      return;
    }

    if (isVoiceListening) {
      setIsVoiceListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognitionAPI();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onstart = () => {
        setIsVoiceListening(true);
        setVoiceNotice("Listening... speak sector name now.");
      };

      recognition.onresult = (event: any) => {
        let final = "";
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            final += event.results[i][0].transcript;
          }
        }
        if (final) {
          const cleaned = final.trim();
          setRealtimeIndustry(cleaned);
          setVoiceNotice(`Spoken sector captured: "${cleaned}"`);
          setIsVoiceListening(false);
        }
      };

      recognition.onerror = (event: any) => {
        setIsVoiceListening(false);
        setVoiceNotice(event.error === "not-allowed" ? "Microphone access denied." : `Voice probe notice: ${event.error}`);
      };

      recognition.onend = () => {
        setIsVoiceListening(false);
      };

      recognition.start();
    } catch {
      setIsVoiceListening(false);
      setVoiceNotice("Could not initialize microphone.");
    }
  };

  // Apply predefined archetype template
  const applyArchetype = (arch: BusinessArchetype) => {
    setActiveMode("profiler");
    setCompanyName(arch.name);
    setIndustry(arch.industry);
    setRevenueRange(arch.revenue);
    setCogsVal(arch.cogs);
    setChallenge(arch.challenge);
    setGoal(arch.goal);
    setErrorMessage(null);
  };

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    if (!companyName.trim()) {
      setErrorMessage("Please supply an Enterprise or Company Name to initiate diagnostics.");
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    setReportsDeck(null);
    setRealtimeResult(null);
    setRealtimeSources([]);

    try {
      const response = await fetch("/api/yona-analytica", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          industry,
          revenueRange,
          cogs: cogsVal || "Standard Core Overhead Structures",
          challenge: challenge || "Eradicating operational and vendor friction points",
          goal: goal || "Optimizing capital margins and securing digital market dominance",
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setReportsDeck(data.report);
      } else {
        setErrorMessage(data.error || "YonaAnalytica modeling connection state broken.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Failed to coordinate response from YonaAnalytica core server nodes.");
    } finally {
      setLoading(false);
    }
  };

  const handleRealtimeQuery = async (type: "p&l" | "forecast", sectorToQuery?: string) => {
    const selectedSector = sectorToQuery || realtimeIndustry;
    setRealtimeType(type);
    if (sectorToQuery) {
      setRealtimeIndustry(sectorToQuery);
    }
    setActiveMode("realtime");
    setRealtimeLoading(true);
    setRealtimeError(null);
    setRealtimeResult(null);
    setRealtimeSources([]);
    setReportsDeck(null);

    try {
      const response = await fetch("/api/yona-realtime", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          sector: selectedSector,
        }),
      });

      const data = await response.json();
      if (response.ok && data.report) {
        setRealtimeResult(data.report);
        setRealtimeSources(data.sources || []);
        setIsQuotaProtected(Boolean(data.isQuotaProtected));
      } else {
        setRealtimeError(data.error || "YonaAnalytica real-time grounding failed.");
      }
    } catch (err) {
      console.error(err);
      setRealtimeError("Failed to coordinate response from YonaAnalytica real-time research nodes.");
    } finally {
      setRealtimeLoading(false);
    }
  };

  const selectedArea = DIAGNOSTIC_FOCUS_AREAS.find(area => area.id === activeTab) || DIAGNOSTIC_FOCUS_AREAS[0];

  return (
    <section id="analytica" className="py-28 relative overflow-hidden bg-gradient-to-b from-[#02050d] via-[#040a18] to-[#010307] border-t border-cyan-500/20">
      
      {/* Laser Top Boundary Accent with Multi-layered Glow */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent shadow-[0_0_28px_rgba(0,240,255,0.9)] z-20" />
      <div className="absolute inset-x-0 top-[2px] h-[1px] bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent z-20" />

      {/* Cybernetic High-Tech Grid Matrix Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#00F0FF_0.8px,transparent_0.8px)] [background-size:28px_28px] opacity-[0.05] pointer-events-none z-0" />

      {/* Atmospheric Quantum Glowing Orbs */}
      <div className="absolute -top-24 left-1/4 w-[620px] h-[620px] bg-gradient-to-br from-cyan-500/15 via-teal-500/8 to-transparent rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="absolute top-[35%] right-[-8%] w-[550px] h-[550px] bg-gradient-to-bl from-blue-600/12 via-cyan-600/8 to-transparent rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-gradient-to-tr from-purple-600/10 via-indigo-600/6 to-transparent rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Giant Ambient Watermark */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 text-[13vw] font-display font-black text-cyan-400/[0.018] select-none pointer-events-none tracking-widest uppercase whitespace-nowrap z-0">
        YONAANALYTICA
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Module Title Header Block: Front & Center Interactive Division Showcase */}
        <div className="mb-16">
          <div className="w-full max-w-5xl mx-auto text-center flex flex-col items-center">
            
            {/* Division 03 Titanium & Cyan Pill Badge */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-cyan-950/90 via-[#071d36]/80 to-navy-950/90 border border-cyan-400/40 shadow-[0_0_30px_rgba(0,240,255,0.25)] mb-6 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              <span className="text-[10px] font-mono tracking-widest text-[#00F0FF] font-black uppercase flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                DIVISION 03 // INTELLECTUAL PERFORMANCE SYSTEMS
              </span>
              <span className="text-gray-600 text-xs hidden sm:inline">•</span>
              <span className="text-[9px] font-mono text-cyan-200/90 tracking-wider uppercase font-bold hidden sm:inline">
                QUANTITATIVE REASONING &amp; AI
              </span>
              <span className="inline-flex px-2 py-0.5 rounded bg-cyan-400/20 text-[8.5px] font-mono font-bold text-cyan-300 border border-cyan-400/40 shadow-sm">
                FLAGSHIP SUITE
              </span>
            </div>

            {/* Front & Center Prominent Interactive Division Heading */}
            <h2 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white tracking-tight leading-[1.05] text-center">
              <span
                role="button"
                tabIndex={0}
                onClick={() => setShowDossierModal(true)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") setShowDossierModal(true); }}
                className="cursor-pointer text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-cyan-400 drop-shadow-[0_4px_35px_rgba(0,240,255,0.45)] hover:drop-shadow-[0_0_65px_rgba(0,240,255,0.85)] hover:from-cyan-100 hover:via-white hover:to-cyan-300 transition-all duration-300 select-none inline-block transform hover:scale-[1.02] active:scale-[0.98] outline-none"
                title="Click to launch interactive YonaAnalytica Division Dossier"
              >
                YonaAnalytica Inc.
              </span>
              <span className="block text-xl sm:text-2xl lg:text-3xl font-display font-semibold text-cyan-200/90 tracking-normal mt-3 text-center max-w-3xl mx-auto">
                Sovereign Intelligence &amp; Quantitative Diagnostics Center
              </span>
            </h2>

            {/* Interactive Division Action Pill Under Title */}
            <div className="flex items-center justify-center gap-3 mt-3">
              <button
                type="button"
                onClick={() => setShowDossierModal(true)}
                className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 hover:bg-cyan-900/80 border border-cyan-400/50 hover:border-cyan-300 text-[10px] font-mono font-bold tracking-widest text-[#00F0FF] uppercase transition-all duration-200 shadow-md shadow-cyan-500/15 cursor-pointer transform hover:scale-[1.03]"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 group-hover:rotate-12 transition-transform" />
                <span>Interactive Division Dossier • Click to Inspect</span>
                <ArrowUpRight className="w-3 h-3 text-cyan-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

            <p className="text-sm sm:text-base font-light text-gray-300 mt-4 max-w-3xl mx-auto leading-relaxed text-center">
              As the analytical vanguard of <strong className="text-white font-medium">Yonas Global Group LLC</strong>, YonaAnalytica Inc. converts complex transaction ledgers, operational bottlenecks, and macroeconomic signals into sharp, investor-ready summaries. From locating hidden profit leaks to modeling real-time debt hurdles, our algorithms arm executive leadership with mathematical precision.
            </p>

            {/* Interactive Mode Lens Switcher Tabs */}
            <div className="mt-8 flex items-center justify-center p-1 rounded-xl bg-[#040e24]/90 border border-cyan-500/30 backdrop-blur-md shadow-lg shadow-cyan-500/10">
              <button
                type="button"
                onClick={() => setHeaderViewMode("telemetry")}
                className={`cursor-pointer px-4 py-2 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  headerViewMode === "telemetry"
                    ? "bg-gradient-to-r from-cyan-950 to-navy-900 border border-cyan-400 text-cyan-100 shadow-md shadow-cyan-500/20"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Activity className="w-3.5 h-3.5 text-cyan-400" />
                <span>1. Core Telemetry</span>
              </button>
              <button
                type="button"
                onClick={() => setHeaderViewMode("capabilities")}
                className={`cursor-pointer px-4 py-2 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  headerViewMode === "capabilities"
                    ? "bg-gradient-to-r from-cyan-950 to-navy-900 border border-cyan-400 text-cyan-100 shadow-md shadow-cyan-500/20"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                <span>2. Operational Pillars</span>
              </button>
              <button
                type="button"
                onClick={() => setHeaderViewMode("standards")}
                className={`cursor-pointer px-4 py-2 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  headerViewMode === "standards"
                    ? "bg-gradient-to-r from-cyan-950 to-navy-900 border border-cyan-400 text-cyan-100 shadow-md shadow-cyan-500/20"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                <span>3. Institutional Standards</span>
              </button>
            </div>

            {/* Dynamic Interactive Card Grid Based on Selected Lens */}
            <div className="w-full max-w-4xl mt-5">
              <AnimatePresence mode="wait">
                {headerViewMode === "telemetry" && (
                  <motion.div
                    key="telemetry"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left"
                  >
                    <button
                      type="button"
                      onClick={() => setShowDossierModal(true)}
                      className="cursor-pointer p-3.5 rounded-xl bg-gradient-to-br from-[#061838] to-[#020918] border border-cyan-500/30 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(0,240,255,0.2)] transition-all group/item"
                    >
                      <div className="flex items-center justify-between text-cyan-400 text-[9.5px] font-mono uppercase tracking-wider font-bold">
                        <span className="flex items-center gap-1.5">
                          <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                          Precision
                        </span>
                        <ArrowUpRight className="w-3 h-3 text-cyan-400 opacity-60 group-hover/item:opacity-100 transition-opacity" />
                      </div>
                      <div className="text-xl sm:text-2xl font-black text-white font-mono mt-1">99.4%</div>
                      <div className="text-[9px] text-cyan-200/70 truncate mt-0.5">Anomaly Detection</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowDossierModal(true)}
                      className="cursor-pointer p-3.5 rounded-xl bg-gradient-to-br from-[#061838] to-[#020918] border border-cyan-500/30 hover:border-teal-400 hover:shadow-[0_0_25px_rgba(20,184,166,0.2)] transition-all group/item"
                    >
                      <div className="flex items-center justify-between text-teal-400 text-[9.5px] font-mono uppercase tracking-wider font-bold">
                        <span className="flex items-center gap-1.5">
                          <Zap className="w-3.5 h-3.5 text-teal-400" />
                          Velocity
                        </span>
                        <ArrowUpRight className="w-3 h-3 text-teal-400 opacity-60 group-hover/item:opacity-100 transition-opacity" />
                      </div>
                      <div className="text-xl sm:text-2xl font-black text-white font-mono mt-1">48ms</div>
                      <div className="text-[9px] text-teal-200/70 truncate mt-0.5">Triage Latency</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowDossierModal(true)}
                      className="cursor-pointer p-3.5 rounded-xl bg-gradient-to-br from-[#061838] to-[#020918] border border-cyan-500/30 hover:border-emerald-400 hover:shadow-[0_0_25px_rgba(16,185,129,0.2)] transition-all group/item"
                    >
                      <div className="flex items-center justify-between text-emerald-400 text-[9.5px] font-mono uppercase tracking-wider font-bold">
                        <span className="flex items-center gap-1.5">
                          <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                          Client ROI
                        </span>
                        <ArrowUpRight className="w-3 h-3 text-emerald-400 opacity-60 group-hover/item:opacity-100 transition-opacity" />
                      </div>
                      <div className="text-xl sm:text-2xl font-black text-white font-mono mt-1">7.4x</div>
                      <div className="text-[9px] text-emerald-200/70 truncate mt-0.5">Capital Recovery</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveMode("realtime");
                        handleRealtimeQuery("p&l", industry);
                      }}
                      className="cursor-pointer p-3.5 rounded-xl bg-gradient-to-br from-[#061838] to-[#020918] border border-cyan-500/30 hover:border-cyan-300 hover:shadow-[0_0_25px_rgba(0,240,255,0.2)] transition-all group/item"
                    >
                      <div className="flex items-center justify-between text-cyan-300 text-[9.5px] font-mono uppercase tracking-wider font-bold">
                        <span className="flex items-center gap-1.5">
                          <Globe className="w-3.5 h-3.5 text-cyan-300" />
                          Grounding
                        </span>
                        <Sparkles className="w-3 h-3 text-cyan-300 group-hover/item:rotate-12 transition-transform" />
                      </div>
                      <div className="text-xl sm:text-2xl font-black text-white font-mono mt-1">Gemini 3.8</div>
                      <div className="text-[9px] text-cyan-200/70 truncate mt-0.5">Real-Time Search • Probe</div>
                    </button>
                  </motion.div>
                )}

                {headerViewMode === "capabilities" && (
                  <motion.div
                    key="capabilities"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveTab("pl-audits")}
                      className="cursor-pointer p-3.5 rounded-xl bg-gradient-to-br from-[#061838] to-[#020918] border border-cyan-500/30 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(0,240,255,0.2)] transition-all text-left"
                    >
                      <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-wider font-bold block">Pillar 01</span>
                      <div className="text-xs sm:text-sm font-bold text-white mt-1">P&amp;L Operational Audits</div>
                      <div className="text-[9px] text-gray-400 mt-1">Deconstructs unit-economics</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab("trend-forecasting")}
                      className="cursor-pointer p-3.5 rounded-xl bg-gradient-to-br from-[#061838] to-[#020918] border border-cyan-550/30 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(0,240,255,0.2)] transition-all text-left"
                    >
                      <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-wider font-bold block">Pillar 02</span>
                      <div className="text-xs sm:text-sm font-bold text-white mt-1">Trend Forecasting</div>
                      <div className="text-[9px] text-gray-400 mt-1">Macro signals &amp; shifts</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab("margin-leaks")}
                      className="cursor-pointer p-3.5 rounded-xl bg-gradient-to-br from-[#061838] to-[#020918] border border-cyan-550/30 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(0,240,255,0.2)] transition-all text-left"
                    >
                      <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-wider font-bold block">Pillar 03</span>
                      <div className="text-xs sm:text-sm font-bold text-white mt-1">Margin Leak Intercept</div>
                      <div className="text-[9px] text-gray-400 mt-1">Recovers vendor variances</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab("expansion-routing")}
                      className="cursor-pointer p-3.5 rounded-xl bg-gradient-to-br from-[#061838] to-[#020918] border border-cyan-550/30 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(0,240,255,0.2)] transition-all text-left"
                    >
                      <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-wider font-bold block">Pillar 04</span>
                      <div className="text-xs sm:text-sm font-bold text-white mt-1">Expansion Routing</div>
                      <div className="text-[9px] text-gray-400 mt-1">Investor-ready dossiers</div>
                    </button>
                  </motion.div>
                )}

                {headerViewMode === "standards" && (
                  <motion.div
                    key="standards"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left"
                  >
                    <div className="p-3.5 rounded-xl bg-gradient-to-br from-[#061838] to-[#020918] border border-cyan-500/30">
                      <div className="flex items-center gap-1.5 text-cyan-400 text-[9.5px] font-mono uppercase tracking-wider font-bold">
                        <Lock className="w-3.5 h-3.5 text-cyan-400" />
                        SOC 2 Type II
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-white mt-1">AICPA SSAE 18</div>
                      <div className="text-[9px] text-cyan-300 font-mono mt-0.5">Zero Data Leakage</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-gradient-to-br from-[#061838] to-[#020918] border border-cyan-500/30">
                      <div className="flex items-center gap-1.5 text-teal-400 text-[9.5px] font-mono uppercase tracking-wider font-bold">
                        <FileText className="w-3.5 h-3.5 text-teal-400" />
                        GAAP &amp; ASC 606
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-white mt-1">100% Certified</div>
                      <div className="text-[9px] text-teal-300 font-mono mt-0.5">Audit-Proof Ledger</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-gradient-to-br from-[#061838] to-[#020918] border border-cyan-500/30">
                      <div className="flex items-center gap-1.5 text-emerald-400 text-[9.5px] font-mono uppercase tracking-wider font-bold">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        NIST AI RMF
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-white mt-1">SR 11-7 Governed</div>
                      <div className="text-[9px] text-emerald-300 font-mono mt-0.5">Explainable AI</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-gradient-to-br from-[#061838] to-[#020918] border border-cyan-500/30">
                      <div className="flex items-center gap-1.5 text-cyan-300 text-[9.5px] font-mono uppercase tracking-wider font-bold">
                        <Zap className="w-3.5 h-3.5 text-cyan-300" />
                        Encryption
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-white mt-1">TLS 1.3 &amp; AES-256</div>
                      <div className="text-[9px] text-cyan-300 font-mono mt-0.5">Isolated Tenants</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Front & Center Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
              <a
                href="#yona-deep-inspector"
                className="cursor-pointer inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-450 via-teal-400 to-cyan-500 hover:from-cyan-350 hover:to-teal-300 text-navy-950 font-black text-xs font-mono tracking-wider uppercase transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 transform hover:scale-[1.02]"
              >
                <span>Launch Deep-Inspector</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => {
                  setActiveMode("realtime");
                  handleRealtimeQuery("p&l", industry);
                }}
                className="cursor-pointer inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#040f26] hover:bg-[#061638] text-cyan-200 border border-cyan-400/40 hover:border-cyan-300 font-bold text-xs font-mono tracking-wider uppercase transition-all shadow-md shadow-cyan-500/10 transform hover:scale-[1.02]"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Probe Real-Time Grounding</span>
              </button>

              <button
                type="button"
                onClick={() => setShowDossierModal(true)}
                className="cursor-pointer inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 hover:text-white border border-white/10 hover:border-white/20 font-bold text-xs font-mono tracking-wider uppercase transition-all"
              >
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span>Division Dossier</span>
              </button>
            </div>

          </div>
        </div>

        {/* ========================================================= */}
        {/* INTERACTIVE DIVISION DOSSIER MODAL OVERLAY */}
        {/* ========================================================= */}
        <AnimatePresence>
          {showDossierModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.25 }}
                className="w-full max-w-3xl rounded-2xl bg-gradient-to-br from-[#061734] via-[#030d22] to-[#01040a] border-2 border-cyan-400/60 shadow-[0_0_80px_rgba(0,240,255,0.35)] relative overflow-hidden max-h-[90vh] flex flex-col"
              >
                {/* Modal Header */}
                <div className="p-6 border-b border-cyan-500/25 flex items-center justify-between relative z-10 bg-[#040e24]/90">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-400/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                      <Cpu className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-black text-[#00F0FF] uppercase tracking-widest">
                          DIVISION 03 // EXECUTIVE DOSSIER
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-display font-black text-white tracking-tight">
                        YonaAnalytica Inc.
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
                    <h4 className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-black mb-2 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5" /> Division Mandate &amp; Institutional Role
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                      YonaAnalytica Inc. is the intellectual performance engine of Yonas Global Group LLC. The division deploys automated ledger algorithms, multi-variable margin decomposition, and search-grounded Gemini 3.8 Flash intelligence to extract unvarnished truth from operational and financial data.
                    </p>
                  </div>

                  {/* Core Metrics Quad */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3 rounded-lg bg-[#030919] border border-cyan-500/25">
                      <div className="text-[9px] font-mono text-cyan-400 uppercase">Precision Index</div>
                      <div className="text-lg font-black text-white font-mono mt-0.5">99.4%</div>
                      <div className="text-[8px] text-gray-400">2.4M records audited</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#030919] border border-cyan-500/25">
                      <div className="text-[9px] font-mono text-teal-400 uppercase">Triage Velocity</div>
                      <div className="text-lg font-black text-white font-mono mt-0.5">48ms</div>
                      <div className="text-[8px] text-gray-400">Micro-batch latency</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#030919] border border-cyan-500/25">
                      <div className="text-[9px] font-mono text-emerald-400 uppercase">Client ROI Multiple</div>
                      <div className="text-lg font-black text-white font-mono mt-0.5">7.4x</div>
                      <div className="text-[8px] text-gray-400">Audited margin recovery</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#030919] border border-cyan-500/25">
                      <div className="text-[9px] font-mono text-cyan-300 uppercase">Grounding Engine</div>
                      <div className="text-lg font-black text-white font-mono mt-0.5">Gemini 3.8</div>
                      <div className="text-[8px] text-gray-400">Live search web queries</div>
                    </div>
                  </div>

                  {/* 4 Pillars Summary */}
                  <div>
                    <h4 className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-black mb-3">
                      Core Quantitative Disciplines
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-lg bg-navy-950/60 border border-white/10">
                        <span className="font-bold text-white block">1. P&amp;L Operational Audits</span>
                        <span className="text-gray-400 text-[11px] mt-1 block">Uncovers hidden margin leaks, COGS creep, and pricing discrepancies before fiscal periods close.</span>
                      </div>
                      <div className="p-3 rounded-lg bg-navy-950/60 border border-white/10">
                        <span className="font-bold text-white block">2. Real-Time Trend Forecasting</span>
                        <span className="text-gray-400 text-[11px] mt-1 block">Correlates macroeconomic rates, supply-chain shifts, and sector demand into actionable forecasting triggers.</span>
                      </div>
                      <div className="p-3 rounded-lg bg-navy-950/60 border border-white/10">
                        <span className="font-bold text-white block">3. Margin Leak Interception</span>
                        <span className="text-gray-400 text-[11px] mt-1 block">Recovers unoptimized capital from legacy system friction, vendor overcharges, and inventory holding drag.</span>
                      </div>
                      <div className="p-3 rounded-lg bg-navy-950/60 border border-white/10">
                        <span className="font-bold text-white block">4. Expansion Routing &amp; Dossiers</span>
                        <span className="text-gray-400 text-[11px] mt-1 block">Formats raw performance into institutional, bank-grade presentation dossiers for lenders and investors.</span>
                      </div>
                    </div>
                  </div>

                  {/* Regulatory & Institutional Assurance */}
                  <div className="p-4 rounded-xl bg-[#020612] border border-cyan-500/30 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[9px] font-mono text-[#00F0FF] uppercase tracking-widest font-black block">
                        INSTITUTIONAL ASSURANCE
                      </span>
                      <p className="text-[11px] text-gray-300 mt-1 font-light">
                        SOC 2 Type II Verified · GAAP ASC 606 Aligned · NIST SR 11-7 Model Risk Governed
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[9px] font-bold border border-emerald-500/30 shrink-0">
                      100% AUDIT READY
                    </span>
                  </div>
                </div>

                {/* Modal Footer Actions */}
                <div className="p-5 border-t border-cyan-500/25 bg-[#040e24] flex flex-col sm:flex-row items-center justify-between gap-3 relative z-10">
                  <div className="text-[10px] font-mono text-gray-400">
                    Sovereign Core Node: <span className="text-cyan-400 font-bold">ONLINE &amp; ACTIVE</span>
                  </div>
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={() => {
                        setShowDossierModal(false);
                        onAction?.("YonaAnalytica AI Reporting Structures");
                      }}
                      className="flex-1 sm:flex-initial px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-450 to-teal-400 text-navy-950 font-black text-xs font-mono uppercase tracking-wider cursor-pointer shadow-md shadow-cyan-400/20"
                    >
                      Deploy AI Diagnostic
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowDossierModal(false)}
                      className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white font-mono text-xs uppercase tracking-wider cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Dynamic Dual Panel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Left Block (Col Span 7): Focus Areas Tab Switcher & Content */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            
            {/* Focus Area Tabs Navigation */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-6">
              {DIAGNOSTIC_FOCUS_AREAS.map(area => {
                const Icon = area.icon;
                const isActive = activeTab === area.id;
                return (
                  <button
                    key={area.id}
                    id={`tab-diagnostics-${area.id}`}
                    type="button"
                    onClick={() => setActiveTab(area.id)}
                    className={`p-3 rounded-lg border text-left flex items-center gap-3 transition-all cursor-pointer duration-300 ${
                      isActive 
                        ? "bg-gradient-to-r from-[#061838] to-[#030f24] border-cyan-400 text-cyan-100 shadow-[0_0_20px_rgba(0,240,255,0.22)] transform scale-[1.01]"
                        : "bg-navy-950/40 border-white/10 text-gray-400 hover:text-white hover:border-cyan-500/30 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className={`p-1.5 rounded ${isActive ? 'bg-cyan-400/20 text-cyan-300 shadow-sm' : 'bg-white/5 text-gray-500'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[9.5px] font-mono font-bold tracking-tight block truncate">
                      {area.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Focus Content Card Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="flex-1 p-6 md:p-8 rounded-xl bg-gradient-to-br from-[#06142a] via-[#030a18] to-[#01040a] border border-cyan-500/30 shadow-[0_4px_35px_rgba(0,240,255,0.12)] flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-44 h-44 bg-[radial-gradient(circle_at_top_right,rgba(0,240,255,0.1),transparent_70%)] pointer-events-none" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 bg-cyan-400/15 border border-cyan-400/40 text-[9px] font-mono font-bold tracking-widest text-[#00F0FF] rounded uppercase">
                        {selectedArea.badge}
                      </span>
                      <span className="text-[10px] text-cyan-200/60 font-mono">YonaAnalytica Intelligence Pillar</span>
                    </div>

                    {selectedArea.isAiCapable && (
                      <span className="inline-flex items-center gap-1.5 text-[8.5px] font-mono bg-cyan-400/20 text-[#00F0FF] px-2.5 py-1 rounded font-black tracking-widest animate-pulse border border-cyan-400/40 shadow-sm">
                        <Sparkles className="w-2.5 h-2.5" /> RUN LIVE AI
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight font-sans">
                    {selectedArea.title}
                  </h3>
                  <p className="text-xs font-mono text-cyan-300 mt-1.5 italic leading-relaxed">
                    "{selectedArea.quote}"
                  </p>

                  <p className="text-xs text-gray-300 font-light mt-4 leading-relaxed">
                    {selectedArea.description}
                  </p>

                  {/* Context specific blocks (e.g. Trend forecasting industry details) */}
                  {"industryDetails" in selectedArea && (
                    <div className="mt-4 p-4 rounded-lg bg-[#020612]/90 border border-cyan-500/20 space-y-2">
                      <span className="block text-[8px] font-mono text-cyan-400 uppercase tracking-widest font-bold">Sector Deployment Specifics</span>
                      <p className="text-[11px] text-gray-300 leading-relaxed font-light">
                        {selectedArea.industryDetails}
                      </p>
                    </div>
                  )}

                  <div className="mt-6 pt-5 border-t border-cyan-500/15">
                    <h4 className="text-[10px] font-mono text-cyan-400 uppercase font-bold tracking-wider mb-2">
                      Direct Results Rendered For Clients
                    </h4>
                    <p className="text-xs text-gray-400 font-light leading-relaxed">
                      {selectedArea.results}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-cyan-500/15 flex flex-col sm:flex-row gap-4 items-center justify-between relative z-10">
                  <div className="flex items-center gap-2 text-[11px] font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="text-gray-400">{selectedArea.metricLabel}:</span>
                    <span className="text-white font-bold">{selectedArea.metricValue}</span>
                  </div>

                  {selectedArea.isAiCapable && (
                    <button
                      type="button"
                      onClick={() => handleRealtimeQuery(selectedArea.aiType || "p&l", industry)}
                      className="cursor-pointer inline-flex items-center gap-1.5 px-4.5 py-2 bg-gradient-to-r from-cyan-450 via-teal-400 to-cyan-500 hover:from-cyan-350 hover:to-teal-300 font-mono text-[9.5px] font-black uppercase text-navy-950 rounded-lg transition-all transform hover:scale-[1.02] shadow-md shadow-cyan-400/20"
                    >
                      <AIForceIcon className="w-3.5 h-3.5 animate-spin" />
                      Run Live AI {selectedArea.title.split(" ")[0]} Audit
                    </button>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

          {/* Right Block (Col Span 5): Interactive Report Constructor */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            
            {/* Tabs for profiler / realtime */}
            <div className="flex bg-[#040e24] p-1.5 rounded-t-xl border-t-2 border-x-2 border-cyan-400/30 gap-1.5">
              <button
                type="button"
                onClick={() => setActiveMode("profiler")}
                className={`flex-1 py-3 text-center text-[10px] font-mono tracking-widest uppercase rounded-lg transition-all cursor-pointer ${
                  activeMode === "profiler"
                    ? "bg-gradient-to-r from-cyan-950 to-navy-900 border border-cyan-400/70 text-cyan-200 font-bold shadow-md shadow-cyan-500/15"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                1. Strategy Profiler
              </button>
              <button
                type="button"
                onClick={() => setActiveMode("realtime")}
                className={`flex-1 py-3 text-center text-[10px] font-mono tracking-widest uppercase rounded-lg transition-all cursor-pointer ${
                  activeMode === "realtime"
                    ? "bg-gradient-to-r from-cyan-950 to-navy-900 border border-cyan-400/70 text-cyan-200 font-bold shadow-md shadow-cyan-500/15"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                2. Real-Time Grounding
              </button>
            </div>

            {/* Profiler module form container */}
            {activeMode === "profiler" ? (
              <form
                onSubmit={handleGenerate}
                className="flex-1 p-6 rounded-b-xl bg-gradient-to-br from-[#06142a] via-[#030a18] to-[#01040a] border-b-2 border-x-2 border-cyan-400/30 shadow-2xl relative flex flex-col justify-between"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(ellipse_at_top_right,rgba(0,240,255,0.08),transparent_60%)] pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between border-b border-cyan-500/20 pb-4 mb-6">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-cyan-400" />
                      <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase font-black">
                        YONAANALYTICA DIAGNOSTICS PROFILER V1.8
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[8px] font-mono text-cyan-300 font-bold">SOVEREIGN CORE ONLINE</span>
                    </div>
                  </div>

                  {errorMessage && (
                    <div className="p-3 mb-4 rounded bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <p>{errorMessage}</p>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 block mb-1">COMPANY/ENTERPRISE NAME *</label>
                        <input
                          required
                          type="text"
                          placeholder="e.g. Apex Properties"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          className="w-full bg-[#050915] border border-white/10 focus:border-cyan-450 rounded px-3 py-2 text-xs text-white placeholder-gray-650 focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono text-gray-400 block mb-1">INDUSTRY SECTOR</label>
                        <select
                          value={industry}
                          onChange={(e) => setIndustry(e.target.value)}
                          className="w-full bg-[#050915] border border-white/10 focus:border-cyan-450 rounded px-3 py-[9px] text-xs text-white focus:outline-none transition-colors"
                        >
                          <option value="Automotive Dealership & Logistics">Automotive Dealership & Logistics</option>
                          <option value="Real Estate Development & Holdings">Real Estate Holding & Placement</option>
                          <option value="Commercial Capital Strategy">Commercial Lending Strategy</option>
                          <option value="Consumer & Luxury Goods">Consumer Brand Strategy</option>
                          <option value="Other Industry Sectors">Other/Uncategorized Industry</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 block mb-1">PROJECTED ANNUAL REVENUE</label>
                        <input
                          type="text"
                          placeholder="e.g. $5M - $10M"
                          value={revenueRange}
                          onChange={(e) => setRevenueRange(e.target.value)}
                          className="w-full bg-[#050915] border border-white/10 focus:border-cyan-450 rounded px-3 py-2 text-xs text-white placeholder-gray-650 focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono text-gray-400 block mb-1">COGS / BASE EXPENDITURES</label>
                        <input
                          type="text"
                          placeholder="e.g. $2.5M (Operating & Capital costs)"
                          value={cogsVal}
                          onChange={(e) => setCogsVal(e.target.value)}
                          className="w-full bg-[#050915] border border-white/10 focus:border-cyan-450 rounded px-3 py-2 text-xs text-white placeholder-gray-655 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <label className="text-[10px] font-mono text-gray-400 block mb-1">CORE OPERATIONAL CHALLENGE</label>
                        <input
                          type="text"
                          placeholder="What is your biggest bottleneck? (e.g. static vendor workflows, capital access)"
                          value={challenge}
                          onChange={(e) => setChallenge(e.target.value)}
                          className="w-full bg-[#050915] border border-white/10 focus:border-cyan-450 rounded px-3 py-2 text-xs text-white placeholder-gray-655 focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] font-mono text-gray-400 block mb-1 font-semibold">PRIMARY 12-MONTH GOAL</label>
                        <input
                          type="text"
                          placeholder="What is your immediate 12-month milestone? (e.g. automated workflows)"
                          value={goal}
                          onChange={(e) => setGoal(e.target.value)}
                          className="w-full bg-[#050915] border border-white/10 focus:border-cyan-450 rounded px-3 py-2 text-xs text-white placeholder-gray-655 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {/* Archetype Quick Select */}
                  <div className="p-3 bg-navy-950/80 border border-white/5 rounded">
                    <span className="text-[8px] font-mono text-gray-500 uppercase tracking-wider block mb-2 leading-none">Pre-populate with Client Archetypes:</span>
                    <div className="flex gap-2.5">
                      {ARCHETYPES.map((arch) => (
                        <button
                          key={arch.name}
                          type="button"
                          onClick={() => applyArchetype(arch)}
                          className="flex-1 text-left p-1.5 rounded bg-[#01040a] hover:bg-white/5 border border-white/5 hover:border-cyan-400/20 text-[9px] transition-all cursor-pointer block truncate"
                        >
                          <span className="font-bold text-white block truncate leading-tight">{arch.name.split(" ")[0]} Group</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="cursor-pointer w-full py-3.5 rounded bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-550 text-navy-950 font-bold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 shadow-lg shadow-gold-500/10 disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-navy-950" />
                        RUNNING MODEL DIAGNOSTICS...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-navy-950" />
                        Generate Diagnostic Report
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex-1 p-6 rounded-b-lg bg-gradient-to-br from-[#060b17] via-[#03060d] to-[#010204] border-b border-x border-white/10 shadow-2xl relative flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(ellipse_at_top_right,rgba(0,240,255,0.06),transparent_60%)] pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-cyan-450 animate-pulse" />
                      <span className="text-[10px] font-mono tracking-widest text-[#00F0FF] uppercase font-bold">
                        GEMINI RESEARCH GROUNDING SHIELD
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                      <span className="text-[8px] font-mono text-gray-500 font-bold">CORE PROBE ONLINE</span>
                    </div>
                  </div>

                  {realtimeError && (
                    <div className="p-3 mb-4 rounded bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300 flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <p>{realtimeError}</p>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-[10px] font-mono text-gray-400 block">TARGET MARKET / SECTOR PROBE</label>
                        <span className="text-[9px] font-mono text-cyan-400 flex items-center gap-1">
                          <Mic className="w-3 h-3 text-cyan-400" />
                          Voice-Enabled Sector Input
                        </span>
                      </div>
                      <div className="relative flex items-center">
                        <input
                          type="text"
                          value={realtimeIndustry}
                          onChange={(e) => setRealtimeIndustry(e.target.value)}
                          placeholder="Speak or type target sector (e.g. Commercial Real Estate)..."
                          className="w-full bg-[#050915] border border-white/10 focus:border-cyan-450 rounded px-3 py-2.5 text-xs text-white focus:outline-none transition-colors pr-10 font-sans"
                        />
                        <button
                          type="button"
                          onClick={toggleSectorVoice}
                          className={`absolute right-1.5 p-1.5 rounded text-xs transition-all cursor-pointer ${
                            isVoiceListening
                              ? "bg-cyan-400 text-navy-950 animate-pulse shadow-[0_0_15px_rgba(0,240,255,0.6)]"
                              : "text-cyan-400 hover:text-white hover:bg-white/10"
                          }`}
                          title={isVoiceListening ? "Stop listening" : "Click to speak sector name using SpeechRecognition API"}
                          aria-label={isVoiceListening ? "Stop voice input" : "Speak sector"}
                        >
                          {isVoiceListening ? <Mic className="w-4 h-4 animate-bounce" /> : <Mic className="w-4 h-4" />}
                        </button>
                      </div>

                      {/* Quick Presets row */}
                      <div className="flex flex-wrap items-center gap-1.5 mt-2">
                        <span className="text-[8.5px] font-mono text-gray-400 uppercase">Presets:</span>
                        {[
                          "Automotive Dealerships",
                          "Commercial Real Estate",
                          "Commercial Lending",
                          "Industrial Logistics"
                        ].map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => {
                              setRealtimeIndustry(preset);
                              setVoiceNotice(`Selected: "${preset}"`);
                            }}
                            className={`px-2 py-0.5 rounded text-[8.5px] font-mono transition-colors cursor-pointer border ${
                              realtimeIndustry === preset
                                ? "bg-cyan-400/20 text-cyan-300 border-cyan-400/40"
                                : "bg-white/5 text-gray-400 hover:text-white border-white/5"
                            }`}
                          >
                            {preset}
                          </button>
                        ))}
                      </div>

                      {voiceNotice && (
                        <div className="text-[10px] font-mono text-cyan-300 mt-1.5 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                          <span>{voiceNotice}</span>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setRealtimeType("p&l")}
                        className={`p-3 rounded border text-left transition-all cursor-pointer ${
                          realtimeType === "p&l"
                            ? "bg-cyan-450/15 border-cyan-450 text-white shadow"
                            : "bg-navy-950/50 border-white/5 text-gray-400 hover:border-white/15"
                        }`}
                      >
                        <span className="text-[9px] font-mono block text-[#00F0FF]">MODULE-01</span>
                        <span className="text-xs font-semibold block mt-1 uppercase text-gray-100 pb-0.5">P&L Cost Grounding</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setRealtimeType("forecast")}
                        className={`p-3 rounded border text-left transition-all cursor-pointer ${
                          realtimeType === "forecast"
                            ? "bg-cyan-450/15 border-cyan-450 text-white shadow"
                            : "bg-navy-950/50 border-white/5 text-gray-400 hover:border-white/15"
                        }`}
                      >
                        <span className="text-[9px] font-mono block text-[#00F0FF]">MODULE-02</span>
                        <span className="text-xs font-semibold block mt-1 uppercase text-gray-100 pb-0.5">Sovereign Forecast</span>
                      </button>
                    </div>

                    <div className="p-3 bg-navy-950/80 rounded border border-white/5 text-[11px] text-gray-400 font-light leading-relaxed">
                      <span className="text-white font-semibold block mb-0.5">YonaAnalytica Grounding:</span> 
                      This module targets direct live queries using Google Gemini Search resources to compile empirical cost margins, interest rates, and regulatory updates current to 2026.
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => handleRealtimeQuery(realtimeType)}
                    disabled={realtimeLoading}
                    className="cursor-pointer w-full py-3.5 rounded bg-gradient-to-r from-[#00F0FF] to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-navy-950 font-bold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/10 disabled:opacity-50"
                  >
                    {realtimeLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-navy-950" />
                        CONNECTING REAL-TIME NODES...
                      </>
                    ) : (
                      <>
                        <Globe className="w-4 h-4 text-navy-950 animate-pulse" />
                        Engage Gemini Dynamic Query
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Dynamic AI Report Presenter Deck (Rendered output in pristine Layout alignment) */}
        {(loading || reportsDeck || realtimeLoading || realtimeResult) ? (
          <div className="mt-8 border border-white/15 rounded-lg bg-[#040711] overflow-hidden shadow-2xl transition-all">
            <div className="bg-navy-900 border-b border-white/5 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-gold-400" />
                <span className="text-[10px] font-mono tracking-widest text-gold-400 uppercase font-black">
                  {realtimeLoading || realtimeResult ? "YONA-REALTIME ANALYTICS PROBE STREAM" : "YONA COMPLIANT EXPLICIT DIAGNOSTIC MATRIX"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {isQuotaProtected && (
                  <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    SOVEREIGN SHIELD ACTIVE
                  </span>
                )}
                <span className="text-[10px] font-mono text-gray-500">
                  {realtimeLoading || realtimeResult ? "PROTOCOL: GROUNDED_COGS_PROBE" : "PROTOCOL: COMPILER_TARGET_VELOCITY"}
                </span>
              </div>
            </div>

            <div className="p-6 md:p-8 max-h-[620px] overflow-y-auto font-sans leading-relaxed text-gray-300">
              {loading || realtimeLoading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-3">
                  <Loader2 className="w-8 h-8 text-gold-400 animate-spin" />
                  <span className="text-xs font-mono text-gray-400 tracking-widest uppercase animate-pulse">
                    {realtimeLoading ? "Probing global databases & running Gemini live web queries..." : "Computing market diagnostics model targets..."}
                  </span>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className={`${realtimeResult && realtimeSources.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-4`}>
                    <div className="prose prose-invert max-w-none text-xs sm:text-sm space-y-4">
                      {/* Raw markdown indicator renderer */}
                      {(realtimeResult || reportsDeck)?.split('\n').map((line, idx) => {
                        if (line.startsWith('###')) {
                          return <h4 key={idx} className="text-lg font-display font-bold text-gold-200 tracking-wide pt-4 border-b border-white/5 pb-2">{line.replace('###', '')}</h4>;
                        }
                        if (line.startsWith('####')) {
                          return <h5 key={idx} className="text-base font-display font-semibold text-white tracking-wide pt-3">{line.replace('####', '')}</h5>;
                        }
                        if (line.startsWith('#####')) {
                          return <h6 key={idx} className="text-sm font-semibold text-gold-300 tracking-wide pt-2">{line.replace('#####', '')}</h6>;
                        }
                        if (line.startsWith('---')) {
                          return <hr key={idx} className="border-white/5 my-4" />;
                        }
                        if (line.startsWith('*   ') || line.startsWith('-   ') || line.startsWith('* ') || line.startsWith('- ')) {
                          return (
                            <div key={idx} className="flex items-start gap-2.5 pl-4 py-0.5">
                              <span className="text-cyan-400 mt-1 shrink-0">•</span>
                              <span>{line.replace(/^(\*\s+|\-\s+)/, '')}</span>
                            </div>
                          );
                        }
                        if (line.trim() === '') return <div key={idx} className="h-2" />;
                        return <p key={idx} className="font-light text-gray-300 leading-relaxed">{line}</p>;
                      })}
                    </div>
                  </div>

                  {/* Grounded references list if available */}
                  {realtimeResult && realtimeSources.length > 0 && (
                    <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-6 max-h-[500px] overflow-y-auto">
                      <span className="text-[10px] font-mono text-gray-400 tracking-wider block mb-4 uppercase font-bold flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                        Grounded Web Citations
                      </span>
                      <div className="space-y-3">
                        {realtimeSources.map((source, index) => (
                          <a
                            key={index}
                            href={source.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block p-3 rounded bg-navy-950/60 border border-white/5 hover:border-cyan-400/30 hover:bg-navy-905/40 transition-all text-left group"
                          >
                            <span className="text-xs font-semibold text-white line-clamp-2 block group-hover:text-cyan-400 transition-colors">
                              {source.title}
                            </span>
                            <span className="text-[9px] font-mono text-[#00F0FF] block mt-1.5 truncate flex items-center gap-1">
                              Visit citation sources
                              <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : null}

        {/* ========================================================= */}
        {/* REAL-TIME SEARCH-GROUNDED MARKET INSIGHTS TERMINAL WIDGET */}
        {/* ========================================================= */}
        <div className="mt-10">
          <MarketInsightsWidget onAction={onAction} />
        </div>

        {/* ========================================================= */}
        {/* SUCCESS METRICS: AI DIAGNOSTICS & MARGIN OPTIMIZATION */}
        {/* ========================================================= */}
        <SuccessMetricsSection 
          sectionId="analytica-success-metrics"
          divisionBadge="YonaAnalytica Inc. • Algorithmic Performance Ledger"
          title="Predictive AI & Margin Success Metrics"
          subtitle="Empirical proof of 99.4% anomaly detection precision, sub-50 millisecond telemetry velocity, and 7.4x audited client capital recovery multiples."
          themeColor="cyan"
          onExploreAction={() => onAction?.("YonaAnalytica AI Reporting Structures")}
          actionButtonLabel="Deploy AI Diagnostic"
          kpis={[
            {
              id: "ai-precision",
              keyLabel: "Key Metric 01",
              title: "Algorithmic Precision Index",
              value: "99.4%",
              unit: "Accuracy",
              comparisonText: "Cross-verified across 2.4M enterprise transaction rows",
              description: "Uncovers subtle ledger reconciliations, duplicate operational billings, and vendor fee discrepancies.",
              icon: AIForceIcon,
              chartType: "area",
              chartTitle: "Algorithmic Margin Leak & Anomaly Detection Accuracy",
              chartSubtitle: "Precision rate of predictive neural parsing models compared to standard manual CPA audits.",
              chartData: [
                { period: "Wk 1", aiPrecision: 97.8, manualAudit: 68.4 },
                { period: "Wk 2", aiPrecision: 98.6, manualAudit: 69.1 },
                { period: "Wk 3", aiPrecision: 99.1, manualAudit: 70.3 },
                { period: "Wk 4", aiPrecision: 99.4, manualAudit: 71.0 }
              ],
              series: [
                { dataKey: "aiPrecision", name: "YonaAnalytica Engine (%)", color: "#00F0FF", fillOpacity: 0.45, unit: "%" },
                { dataKey: "manualAudit", name: "Manual Sampling Baseline (%)", color: "#64748B", fillOpacity: 0.15, unit: "%" }
              ],
              yAxisUnit: "%",
              yAxisDomain: [60, 100]
            },
            {
              id: "triage-velocity",
              keyLabel: "Key Metric 02",
              title: "Real-Time Anomaly Triage Velocity",
              value: "48ms",
              unit: "Latency",
              comparisonText: "-99.9% faster than 14-day month-end reviews",
              description: "Identifies unit-economic margin bleed before fiscal periods close, preventing permanent profit leakage.",
              icon: Zap,
              chartType: "bar",
              chartTitle: "Transaction Ingestion & Triage Velocity (Milliseconds)",
              chartSubtitle: "Latency from transaction ledger posting to algorithmic diagnostic flag.",
              chartData: [
                { period: "Batch 1", yonaVelocity: 52, batchJob: 840 },
                { period: "Batch 2", yonaVelocity: 48, batchJob: 810 },
                { period: "Batch 3", yonaVelocity: 44, batchJob: 860 },
                { period: "Batch 4", yonaVelocity: 48, batchJob: 830 }
              ],
              series: [
                { dataKey: "yonaVelocity", name: "YonaAnalytica Micro-Batch (ms)", color: "#3B82F6", unit: "ms" },
                { dataKey: "batchJob", name: "Standard ERP Sync (ms/10)", color: "#64748B", unit: "ms" }
              ],
              yAxisUnit: "ms",
              yAxisDomain: [0, 900]
            },
            {
              id: "roi-multiple",
              keyLabel: "Key Metric 03",
              title: "Empirical Client ROI Multiple",
              value: "7.4x",
              unit: "Return",
              comparisonText: "Average net recovered margin vs analytical deployment cost",
              description: "Direct capital reclaimed from inventory holding friction, vendor over-invoicing, and pricing inefficiency.",
              icon: Sparkles,
              chartType: "line",
              chartTitle: "Cumulative Client Capital Recovery Multiple",
              chartSubtitle: "Net dollars returned to client balance sheet per dollar allocated to YonaAnalytica suite.",
              chartData: [
                { period: "Q1", roiMultiple: 3.2, costBasis: 1.0 },
                { period: "Q2", roiMultiple: 4.8, costBasis: 1.0 },
                { period: "Q3", roiMultiple: 6.2, costBasis: 1.0 },
                { period: "Q4", roiMultiple: 7.4, costBasis: 1.0 }
              ],
              series: [
                { dataKey: "roiMultiple", name: "Recovered Net Margin Multiple", color: "#10B981", unit: "x" },
                { dataKey: "costBasis", name: "Deployment Cost Baseline", color: "#64748B", unit: "x" }
              ],
              yAxisUnit: "x",
              yAxisDomain: [0, 9]
            }
          ]}
        />

        {/* ========================================================= */}
        {/* INTERACTIVE DEEP-INSPECTOR FOR YONAANALYTICA INC. */}
        {/* ========================================================= */}
        <YonaAnalyticaDeepInspector onAction={onAction} />

        {/* ========================================================= */}
        {/* THREE STEPS TO GET STARTED: AI DIAGNOSTIC & MARGIN ROADMAP */}
        {/* ========================================================= */}
        <StepProgressIndicator 
          sectionId="analytica-three-steps"
          badgeText="Three Steps to Get Started • AI Diagnostic Telemetry Track"
          title="Three Steps to Get Started"
          subtitle="A structured 3-phase roadmap from financial telemetry ingestion to deep AI margin leak detection and executive decision optimization. Hover or click each milestone for real-time progress animations and diagnostic feedback."
          steps={ANALYTICA_START_STEPS}
          themeColor="cyan"
          actionButtonLabel="Launch Profiler"
          onAction={() => onAction?.("YonaAnalytica AI Reporting Structures")}
        />

        {/* ========================================================= */}
        {/* COMPLIANCE & REGULATORY SECTION: SOC 2, GAAP & AI RISK */}
        {/* ========================================================= */}
        <ComplianceRegulatorySection 
          sectionId="analytica-compliance-regulatory"
          badgeText="Financial Telemetry Security & AI Model Governance"
          title="Compliance & Regulatory Standards:"
          titleHighlight="SOC 2 Type II, GAAP Precision & NIST AI Governance"
          subtitle="YonaAnalytica operates under audited SOC 2 Type II security parameters, strict GAAP financial reporting presentation standards, and NIST-aligned explainable AI model governance."
          themeColor="cyan"
          legalNotice="All automated analytical and machine intelligence outputs are validated under AICPA SSAE 18 standards, ASC 606 revenue principles, and SR 11-7 model risk management guidance. Client proprietary datasets are air-gapped and never used for public model training."
          standards={[
            {
              id: "soc2-type2",
              shortTitle: "SOC 2 Type II Certified",
              badgeLabel: "Audited Cloud Security",
              codification: "AICPA Trust Services Criteria (TSC)",
              governingStatute: "AICPA SSAE 18 Standard",
              regulatoryAuthority: "Independent CPA Auditing Bodies & AICPA",
              fiduciaryCommitment: "Guarantees enterprise client telemetry, ERP APIs, and accounting data streams are processed in end-to-end encrypted enclaves with zero data leakage.",
              summary: "Rigorous independent examination validating system security, processing integrity, confidentiality, and data availability across all analytical operations.",
              rules: [
                "Continuous automated vulnerability scanning and third-party penetration testing",
                "Zero-knowledge TLS 1.3 in-transit and AES-256 at-rest ledger encryption",
                "Strict role-based access control (RBAC) with audited multi-factor authorization"
              ],
              borrowerProtections: [
                "Customer accounting records protected under isolated sovereign tenant databases",
                "Guaranteed immediate breach notification and forensic audit trail export",
                "Annual SOC 2 Type II auditor certification available under NDA"
              ],
              verificationMetric: { label: "SOC 2 Audit", value: "Type II Verified" },
              icon: Lock
            },
            {
              id: "gaap-aicpa",
              shortTitle: "GAAP & ASC 606 Parity",
              badgeLabel: "Financial Accounting Standards",
              codification: "FASB ASC / GAAP Financial Presentation",
              governingStatute: "Generally Accepted Accounting Principles",
              regulatoryAuthority: "Financial Accounting Standards Board (FASB)",
              fiduciaryCommitment: "Aligns automated profit & loss decompositions and reconciliation rules with GAAP revenue recognition standards (ASC 606).",
              summary: "Establishes authoritative framework for revenue measurement, expense matching, and inventory cost recognition (ASC 330), ensuring predictive figures withstand institutional auditor scrutiny.",
              rules: [
                "Compliant five-step revenue recognition modeling under ASC 606",
                "Standardized accrual-to-cash reconciling algorithms",
                "Immutable digital transaction logs with verifiable audit timestamps"
              ],
              borrowerProtections: [
                "Investor-grade financial reporting suitable for bank underwriting and M&A diligence",
                "Elimination of arbitrary non-GAAP metric distortions or deceptive accounting tags",
                "Full traceability from high-level EBITDA summaries back to original line-item entries"
              ],
              verificationMetric: { label: "GAAP Parity", value: "100% Certified" },
              icon: FileText
            },
            {
              id: "nist-ai-rmf",
              shortTitle: "NIST AI Risk Governance",
              badgeLabel: "AI Model Transparency",
              codification: "ISO/IEC 27001:2022 & NIST AI RMF",
              governingStatute: "Federal Reserve / OCC Guidance (SR 11-7)",
              regulatoryAuthority: "International Organization for Standardization & NIST",
              fiduciaryCommitment: "Ensures predictive algorithms are explainable, audited for statistical bias, and fully compliant with federal model risk management guidance (SR 11-7).",
              summary: "Comprehensive international standard specifying requirements for establishing, implementing, maintaining, and continually improving an Information Security Management System (ISMS) and trustworthy AI governance.",
              rules: [
                "Formal model risk management and explainability documentation under SR 11-7",
                "Quarterly algorithmic drift calibration against actual audited tax filings",
                "Strict air-gapped model execution preventing proprietary client data model training"
              ],
              borrowerProtections: [
                "Zero unverified 'black-box' financial adjustments affecting business valuations",
                "Protection of trade secret financial metrics and vendor supplier pricing lists",
                "Certified explainability reports detailing the exact rationale for every identified margin anomaly"
              ],
              verificationMetric: { label: "AI Governance", value: "NIST Aligned" },
              icon: ShieldCheck
            }
          ]}
        />

        {/* Division Call-To-Action Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 p-8 rounded-xl bg-gradient-to-br from-[#061838] via-[#030d22] to-[#01040b] border-2 border-cyan-400/40 relative overflow-hidden group shadow-[0_0_50px_rgba(0,240,255,0.18)]"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(circle_at_top_right,rgba(0,240,255,0.14),transparent_70%)] pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none animate-pulse" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/40 text-[9.5px] font-mono tracking-widest text-[#00F0FF] font-bold uppercase mb-4">
                <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                YonaAnalytica Inc. // Deploy Ledger Intelligence
              </span>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight mb-3">
                Deconstruct Ledger Sheets &amp; Intercept Margin Profit Leaks
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed font-sans">
                YonaAnalytica Inc. parses complex balance sheets to highlight hidden cost pressures. Unlock true structural clarity, deploy real-time forecasting trend engines, and optimize operating margins by scheduling an executive diagnostic review.
              </p>
            </div>
            <div className="flex-shrink-0 flex items-center">
              <button
                type="button"
                onClick={() => onAction?.("YonaAnalytica AI Reporting Structures")}
                className="w-full md:w-auto px-7 py-4 rounded-lg bg-gradient-to-r from-cyan-450 via-teal-400 to-cyan-500 hover:from-cyan-350 hover:to-teal-300 text-navy-950 font-black text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-xl shadow-cyan-500/25 cursor-pointer transform group-hover:scale-[1.02]"
              >
                <span>Trigger Ledger Profiler</span>
                <ArrowRight className="w-4 h-4 text-navy-950 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Executive Inquiry FAQ Accordion */}
        <ExecutiveInquiryAccordion divisionId="yona-analytica" />

        {/* Detailed Client Impact & Regulatory Compliance Disclaimer */}
        <div className="mt-16 border border-white/5 rounded-lg bg-navy-950/20 p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-8 items-start justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-[8px] font-mono text-[#00F0FF] uppercase font-black tracking-widest bg-white/5 px-2 py-0.5 rounded leading-none mb-3">
                REGULATORY OPERATIONS & COMPLIANCE DISCLOSURE
              </span>
              <h4 className="text-sm font-bold text-white mb-2 font-sans tracking-tight">
                Overall Client Impact & Diagnostic Assessment Criteria
              </h4>
              <p className="text-xs text-gray-450 font-light leading-relaxed">
                YonaAnalytica Inc. has helped enterprise clients turn raw data into executive intelligence, gain critical market insight, identify profit leaks, improve financial visibility, evaluate risk, and make more strategic growth decisions. Through AI-driven business intelligence, P&L operational audits, trend forecasting, market analysis, margin leak detection, and investor-ready reporting, YonaAnalytica Inc. has helped clients stay competitive, respond faster to market shifts, and outperform competition by using better information, clearer reporting, and more disciplined execution.
              </p>
              <p className="text-xs text-gray-500 font-light leading-relaxed mt-3 border-t border-white/5 pt-3">
                Results vary based on business type, available data, market conditions, reporting accuracy, industry volatility, management execution, and how fully the recommended strategies are implemented. Results vary based on business type, available data, market conditions, reporting accuracy, industry volatility, management execution, and the level of implementation.
              </p>
            </div>
            
            <div className="w-full md:w-auto bg-[#040811] p-4.5 rounded-lg border border-white/5 flex items-center gap-3.5 min-w-[200px]">
              <div className="w-9 h-9 rounded bg-cyan-455/10 flex items-center justify-center text-cyan-400 flex-shrink-0">
                <ShieldAlert className="w-4.5 h-4.5" />
              </div>
              <div className="space-y-0.5">
                <span className="block text-[8px] font-mono text-gray-500 uppercase tracking-widest leading-none">UNDERWRITTEN BY</span>
                <span className="block text-xs text-white font-extrabold uppercase font-sans tracking-wide leading-tight">YonaAnalytica Inc.</span>
                <span className="block text-[9px] text-[#00F0FF] font-mono tracking-tighter">DIAGNOSTIC BLOCK // SECURE</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
