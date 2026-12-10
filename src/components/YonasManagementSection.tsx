import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, animate } from "motion/react";
import { 
  Building2, 
  Users, 
  Handshake, 
  UserPlus, 
  Sliders, 
  FileText, 
  Car, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle2, 
  LineChart, 
  Clock, 
  ShieldCheck, 
  Minimize2, 
  Sparkles,
  Info,
  FileCheck,
  Lock,
  Activity,
  Zap,
  X,
  ArrowUpRight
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

// Focus Areas Data matching user content directly
const FOCUS_AREAS = [
  {
    id: "dealership",
    title: "Dealership Operations",
    icon: Car,
    tagline: "Logistical Excellence & Deal Flow Pipeline Security",
    description: "Yonas Management Inc. supports automotive dealerships by improving the daily structure of sales operations, finance coordination, inventory movement, customer handling, deal processing, lender communication, title follow-up, compliance-conscious documentation, and final funding preparation.",
    detailedTarget: "Our dealership operations support is designed to help dealers reduce bottlenecks, increase deal efficiency, improve customer experience, and maintain stronger internal accountability from vehicle acquisition to final delivery.",
    results: "Yonas Management has helped dealerships dramatically improve sales activity by creating stronger deal-flow systems, improving customer follow-up, organizing lender submissions, strengthening inventory presentation, and reducing operational delays. By helping dealerships better manage their pipeline, inventory, customer communication, and funding process, our clients have seen meaningful increases in sales volume and monthly revenue, with dealership clients experiencing an average monthly revenue increase of 76%.",
    metricLabel: "Operational Speed Boost",
    metricValue: "4.5x faster",
    bullets: [
      "Lender submission organization",
      "Title follow-up structured calendars",
      "Compliance-conscious deal documentation",
      "Final funding folder preparation checklists"
    ]
  },
  {
    id: "enterprise",
    title: "Enterprise Management",
    icon: Building2,
    tagline: "Scalable Operational Blueprint for Multilocation Teams",
    description: "Yonas Management Inc. assists businesses with creating scalable operational structures that support growth across departments, teams, and locations. This includes management oversight, internal reporting, role clarification, process documentation, accountability systems, executive-level planning, and business performance review.",
    detailedTarget: "Our enterprise management services are built for business owners who need more than basic administration. We help create organized internal structures that allow the business to grow without becoming disorganized, overly reactive, or dependent on one person.",
    results: "Yonas Management has helped clients build stronger operational foundations by identifying gaps in leadership, workflow, communication, reporting, and accountability. For dealership clients, these improvements have contributed to stronger revenue performance, improved sales consistency, and better monthly tracking. By creating more organized business environments, clients have been able to operate with better visibility, stronger control, and improved decision-making.",
    metricLabel: "Leadership Efficiency",
    metricValue: "+85% Autonomy",
    bullets: [
      "Inter-departmental role matrices",
      "Standard Operating Procedure (SOP) design",
      "Active executive performance loops",
      "Accountability reporting cadence"
    ]
  },
  {
    id: "vendor",
    title: "Vendor Coordination",
    icon: Handshake,
    tagline: "Maximizing Partnership Value & Vendor Responsiveness",
    description: "Yonas Management Inc. helps businesses manage vendor relationships more effectively by coordinating communication, onboarding vendors, organizing service expectations, reviewing performance, and ensuring that vendors are aligned with the company’s operational goals.",
    detailedTarget: "For dealerships, vendor relationships directly impact profitability, customer satisfaction, advertising performance, financing options, inventory movement, software efficiency, title work, service timelines, and funding speed.",
    results: "Yonas Management has assisted clients in improving vendor responsiveness, reducing miscommunication, organizing vendor documentation, and streamlining communication with lenders, software providers, advertising partners, service vendors, floor-plan companies, and operational support teams. These improvements have helped clients reduce delays, improve dealership efficiency, and support stronger sales performance.",
    metricLabel: "Vendor SLA Attainment",
    metricValue: "99.2% Alignment",
    bullets: [
      "Onboarding packet standardization",
      "Lender system interface checks",
      "Software vendor interface optimization",
      "Floor-plan coordination pipelines"
    ]
  },
  {
    id: "onboarding",
    title: "Onboarding Systems",
    icon: UserPlus,
    tagline: "Compliance-Conscious Integration for High Performance",
    description: "Yonas Management Inc. develops onboarding systems for employees, contractors, vendors, dealerships, and business partners. Our onboarding structure focuses on clarity, documentation, process education, workflow expectations, access setup, role-based training, and compliance-conscious operating standards.",
    detailedTarget: "A strong onboarding system helps reduce confusion, prevent avoidable mistakes, and create a consistent experience for everyone entering the business ecosystem.",
    results: "Yonas Management has helped clients create smoother onboarding experiences by organizing required documents, clarifying role expectations, building step-by-step intake processes, and helping new team members or partners understand how to operate within the company’s structure. These systems have helped dealerships reduce training gaps, improve internal accountability, and maintain stronger performance during periods of growth, staffing changes, and operational transition.",
    metricLabel: "Onboarding Time Compression",
    metricValue: "-60% Ramp-Up",
    bullets: [
      "Compliance-conscious step-by-step intake",
      "Role-based access & system setup logs",
      "Operational standards handbook blueprints",
      "Periodic reviews with performance targets"
    ]
  },
  {
    id: "workflow",
    title: "Workflow Improvement",
    icon: Sliders,
    tagline: "Process Redesign to Eliminate Revenue Leakages",
    description: "Yonas Management Inc. reviews current business workflows and identifies inefficiencies, redundancies, delays, and missed revenue opportunities. We help redesign processes so that daily operations become more organized, measurable, and easier to manage.",
    detailedTarget: "Workflow improvement may include deal flow tracking, customer communication processes, funding timelines, document management, CRM usage, task delegation, sales follow-up, lender coordination, title tracking, and performance reporting.",
    results: "Yonas Management has helped clients improve workflow by identifying where files, deals, customers, tasks, and communications were getting delayed. By implementing stronger processes, dealerships have been able to reduce missed follow-ups, improve sales consistency, increase productivity, and create a more predictable operational rhythm. These workflow improvements have contributed to increased sales activity and stronger monthly revenue outcomes for client dealerships.",
    metricLabel: "Redundancy Exclusion Rate",
    metricValue: "42% Less Friction",
    bullets: [
      "CRM pipeline bottlenecks tracking",
      "Active deal status boards",
      "Funding timeline compression loops",
      "Title tracking & escrow speedups"
    ]
  },
  {
    id: "admin",
    title: "Administrative Management",
    icon: FileText,
    tagline: "Proactive Guardrails & Structured Business Continuity",
    description: "Yonas Management Inc. provides administrative structure to support the daily needs of growing businesses. This includes document organization, compliance-conscious recordkeeping, internal communication, scheduling support, business correspondence, customer documentation, vendor files, lender communication, title follow-up, and operational tracking.",
    detailedTarget: "Strong administrative management is essential for protecting the business, maintaining professionalism, and ensuring that important tasks do not fall through the cracks.",
    results: "Yonas Management has helped clients improve administrative organization by creating better documentation systems, organizing business records, improving communication templates, preparing professional letters and agreements, and supporting follow-up processes with banks, vendors, customers, lenders, and regulatory-related matters. This has helped dealerships operate more professionally, respond faster, reduce administrative delays, and maintain stronger records for business continuity.",
    metricLabel: "Compliance Score",
    metricValue: "Perfect 100%",
    bullets: [
      "Compliance-conscious record organization",
      "SLA follow-ups with major commercial banks",
      "Lender template & document standards",
      "Audit preparation templates"
    ]
  }
];

const MANAGEMENT_START_STEPS: StepItem[] = [
  {
    step: 1,
    phase: "Phase I: Operational Diagnostic",
    title: "Dealership Intake & Pipeline Bottleneck Audit",
    description: "Deep audit of dealership sales operations, deal desk processing, lender submission delays, inventory turn velocity, and contract-to-funding friction.",
    timeline: "24-48 Hours",
    completionPercentage: 33,
    statusBadge: "Operational Audit",
    clarityInsight: "Exposes administrative bottlenecks causing average 8-day funding delays and inventory carrying cost overruns.",
    deliverables: ["Deal Desk Flow Audit", "Lender Submission Friction Analysis", "Inventory Turnover Matrix"],
    icon: Car
  },
  {
    step: 2,
    phase: "Phase II: Workflow Integration",
    title: "Custom Compliance Workbook & SOP Implementation",
    description: "Deployment of standardized deal packaging protocols, title tracking calendars, and compliance-conscious lender routing checklists.",
    timeline: "3-5 Business Days",
    completionPercentage: 66,
    statusBadge: "Workflow Integration",
    clarityInsight: "Establishes structured internal accountability so all deals clear finance and title desks without lender kickbacks.",
    deliverables: ["Customized Compliance Workbook", "Inter-Departmental SOPs", "Lender Routing & Checklist Protocol"],
    icon: FileCheck
  },
  {
    step: 3,
    phase: "Phase III: Funding Acceleration",
    title: "Compress Contract-to-Funding to 3 Days & Scale",
    description: "Active execution phase where funding timelines compress from 8 days to 3 days, unlocking 76% average dealership revenue growth.",
    timeline: "7-14 Days",
    completionPercentage: 100,
    statusBadge: "Full Deployment",
    clarityInsight: "Permanently secures capital velocity, eliminates dealer reserve chargebacks, and establishes scalable executive oversight.",
    deliverables: ["3-Day Funding Turnaround", "Active Deal Desk Optimization", "76% Revenue Scalability Dashboard"],
    icon: TrendingUp
  }
];

interface YonasManagementSectionProps {
  onAction?: (serviceName: string) => void;
}

export default function YonasManagementSection({ onAction }: YonasManagementSectionProps = {}) {
  const [activeTab, setActiveTab] = useState<string>("dealership");
  const [growthScenario, setGrowthScenario] = useState<"stable" | "aggressive">("aggressive");
  const [showDossierModal, setShowDossierModal] = useState<boolean>(false);
  
  // Growth simulation states (dealership focus)
  const [baselineMonthlyRevenue, setBaselineMonthlyRevenue] = useState<number>(350000);
  const [delayDays, setDelayDays] = useState<number>(8); // Days of operational bottleneck
  const [vendorClarity, setVendorClarity] = useState<"low" | "medium" | "aligned">("medium");

  // States of animated parameters for visual layout animations
  const [animatedRevenue, setAnimatedRevenue] = useState<number>(350000);
  const [animatedDelay, setAnimatedDelay] = useState<number>(8);

  const targetGrowthRatio = growthScenario === "aggressive" ? 1.76 : 1.38;
  const [animatedGrowthRatio, setAnimatedGrowthRatio] = useState<number>(1.76);

  const targetVendorMultiplier = vendorClarity === "aligned" ? 0.25 : vendorClarity === "medium" ? 0.35 : 0.5;
  const [animatedVendorMultiplier, setAnimatedVendorMultiplier] = useState<number>(0.35);

  useEffect(() => {
    const controls = animate(animatedRevenue, baselineMonthlyRevenue, {
      type: "spring",
      stiffness: 80,
      damping: 18,
      onUpdate: (latest) => setAnimatedRevenue(latest)
    });
    return () => controls.stop();
  }, [baselineMonthlyRevenue]);

  useEffect(() => {
    const controls = animate(animatedDelay, delayDays, {
      type: "spring",
      stiffness: 80,
      damping: 18,
      onUpdate: (latest) => setAnimatedDelay(latest)
    });
    return () => controls.stop();
  }, [delayDays]);

  useEffect(() => {
    const controls = animate(animatedGrowthRatio, targetGrowthRatio, {
      type: "spring",
      stiffness: 80,
      damping: 18,
      onUpdate: (latest) => setAnimatedGrowthRatio(latest)
    });
    return () => controls.stop();
  }, [targetGrowthRatio]);

  useEffect(() => {
    const controls = animate(animatedVendorMultiplier, targetVendorMultiplier, {
      type: "spring",
      stiffness: 80,
      damping: 18,
      onUpdate: (latest) => setAnimatedVendorMultiplier(latest)
    });
    return () => controls.stop();
  }, [targetVendorMultiplier]);

  // Dynamic calculations based on growth scenario: Aggressive = 76% observed average, Stable = 38% baseline structured stability
  const averageGrowthRatio = targetGrowthRatio;
  const simulatedOptimizedRevenue = Math.round(animatedRevenue * animatedGrowthRatio);
  const revenueGain = simulatedOptimizedRevenue - Math.round(animatedRevenue);
  
  // Simulated funding delay reduction
  const initialFundingTime = Math.round(animatedDelay);
  const optimizedFundingTime = Math.max(1, Math.round(animatedDelay * animatedVendorMultiplier));
  const fundingDaysSaved = Math.max(0, initialFundingTime - optimizedFundingTime);

  const selectedArea = FOCUS_AREAS.find(area => area.id === activeTab) || FOCUS_AREAS[0];

  // Generate 12-month trajectory data based on current baseline and simulated growth
  const trajectoryData = Array.from({ length: 12 }, (_, i) => {
    const monthIndex = i + 1;
    // Compounding growth curve toward the full revenue gain
    // S-curve or gradual ramp-up: progress goes from 0 to 1
    const progress = Math.sin((i / 11) * Math.PI / 2); // Accelerating curve
    const currentOptimized = Math.round(animatedRevenue + revenueGain * progress);
    const standardBaseline = Math.round(animatedRevenue * (1 + (i * 0.005))); // 0.5% organic growth per month as baseline
    
    return {
      monthName: `Month ${monthIndex}`,
      "Standard Baseline": standardBaseline,
      "Yonas Restructured": currentOptimized,
      addedValue: currentOptimized - standardBaseline,
    };
  });

  // Define a dynamic chart height that responds smoothly to both scenario selections and baseline metrics
  const baseHeight = growthScenario === "aggressive" ? 340 : 280;
  // Let the baseline revenue map slightly to the height (from 0 to 40 additional pixels)
  const bonusHeight = Math.round(((animatedRevenue - 100000) / 2900000) * 40);
  const chartHeight = baseHeight + bonusHeight;

  return (
    <section id="management-operations" className="py-28 relative overflow-hidden bg-gradient-to-b from-[#02050d] via-[#051410] to-[#010307] border-t border-emerald-500/20">
      
      {/* Laser Top Boundary Accent with Multi-layered Emerald Glow */}
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#10B981] to-transparent shadow-[0_0_28px_rgba(16,185,129,0.9)] z-20" />
      <div className="absolute inset-x-0 top-[2px] h-[1px] bg-gradient-to-r from-transparent via-emerald-300/40 to-transparent z-20" />

      {/* Cybernetic High-Tech Grid Matrix Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#10B981_0.8px,transparent_0.8px)] [background-size:28px_28px] opacity-[0.05] pointer-events-none z-0" />

      {/* Atmospheric Quantum Glowing Orbs */}
      <div className="absolute -top-24 left-1/4 w-[620px] h-[620px] bg-gradient-to-br from-emerald-500/15 via-teal-500/8 to-transparent rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="absolute top-[35%] right-[-8%] w-[550px] h-[550px] bg-gradient-to-bl from-blue-600/12 via-indigo-600/8 to-transparent rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-gradient-to-tr from-amber-600/10 via-emerald-600/6 to-transparent rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Giant Ambient Watermark */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 text-[13vw] font-display font-black text-emerald-400/[0.018] select-none pointer-events-none tracking-widest uppercase whitespace-nowrap z-0">
        YONAS MANAGEMENT
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Module Title Header Block: High-Impact Division Showcase (Front & Center) */}
        <div className="text-center max-w-4xl mx-auto mb-14 relative z-10">
          
          {/* Division 01 Titanium & Emerald Pill Badge */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-950/90 via-[#062215]/80 to-navy-950/90 border border-emerald-400/40 shadow-[0_0_25px_rgba(16,185,129,0.25)] mb-5 backdrop-blur-md mx-auto">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-[10px] font-mono tracking-widest text-emerald-300 font-black uppercase flex items-center gap-1.5">
              <Car className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              DIVISION 01 // DEALERSHIP MANAGEMENT &amp; OPERATIONAL INFRASTRUCTURE
            </span>
            <span className="text-gray-600 text-xs hidden sm:inline">•</span>
            <span className="text-[9px] font-mono text-emerald-200/90 tracking-wider uppercase font-bold hidden sm:inline">
              AUTOMOTIVE &amp; COMMERCIAL WHOLESALE HUB
            </span>
            <span className="inline-flex px-1.5 py-0.5 rounded bg-emerald-400/20 text-[8px] font-mono font-bold text-emerald-300 border border-emerald-400/40">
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
              className="cursor-pointer text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-teal-100 to-emerald-400 drop-shadow-[0_4px_35px_rgba(16,185,129,0.45)] hover:drop-shadow-[0_0_65px_rgba(16,185,129,0.85)] hover:from-teal-100 hover:via-white hover:to-emerald-300 transition-all duration-300 select-none inline-block transform hover:scale-[1.02] active:scale-[0.98] outline-none"
              title="Click to launch interactive Yonas Management Division Dossier"
            >
              Yonas Management Inc.
            </span>
            <span className="block text-xl sm:text-2xl lg:text-3xl font-display font-semibold text-emerald-200/90 tracking-normal mt-3 text-center max-w-3xl mx-auto">
              Automotive Dealership Management &amp; Enterprise Logistics Center
            </span>
          </h2>

          {/* Interactive Inspection Chip */}
          <div className="flex items-center justify-center gap-3 mt-4">
            <button
              type="button"
              onClick={() => setShowDossierModal(true)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/70 border border-emerald-400/40 text-[9.5px] font-mono tracking-widest text-emerald-300 hover:text-white uppercase font-bold hover:bg-emerald-900/60 transition-all cursor-pointer shadow-sm group"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              <span>Inspect Division Dossier</span>
              <ArrowUpRight className="w-3 h-3 text-emerald-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <p className="text-sm sm:text-base font-light text-gray-300 mt-4 max-w-3xl mx-auto leading-relaxed text-center">
            As the operational foundation and automotive vanguard of <strong className="text-white font-medium">Yonas Global Group LLC</strong>, Yonas Management Inc. engineers high-velocity dealership workflows, eliminates contract-to-funding friction, and structures institutional logistics operations. We turn administrative bottlenecks into disciplined, revenue-expanding machinery.
          </p>

          {/* Centered Quick Action Command Deck */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <button
              type="button"
              onClick={() => onAction?.("Dealership Operations Management")}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-emerald-450 via-teal-400 to-emerald-500 hover:from-emerald-350 hover:to-teal-300 text-navy-950 text-xs font-mono font-black tracking-wider uppercase transition-all shadow-lg shadow-emerald-500/25 hover:shadow-emerald-400/40 cursor-pointer transform hover:scale-[1.02]"
            >
              <span>Deploy Dealership Intake</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setGrowthScenario("aggressive");
                setBaselineMonthlyRevenue(500000);
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-emerald-950/70 hover:bg-emerald-900/70 text-emerald-200 border border-emerald-500/40 text-xs font-mono font-bold tracking-wider uppercase transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Simulate $500k Run-Rate (+76% APY)</span>
            </button>
          </div>

          {/* Division Key Performance Quick-Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-6 border-t border-emerald-500/20 max-w-3xl mx-auto text-center">
            <div className="p-3 rounded-lg bg-[#061810]/80 border border-emerald-500/25">
              <div className="flex items-center justify-center gap-1.5 text-emerald-400 text-[9px] font-mono uppercase tracking-wider font-bold">
                <Clock className="w-3 h-3 text-emerald-400 animate-pulse" />
                Funding Velocity
              </div>
              <div className="text-base sm:text-xl font-black text-white font-mono mt-0.5">3 Days</div>
              <div className="text-[8.5px] text-gray-400 truncate">Compressed from 8 Days</div>
            </div>
            <div className="p-3 rounded-lg bg-[#061810]/80 border border-emerald-500/25">
              <div className="flex items-center justify-center gap-1.5 text-teal-400 text-[9px] font-mono uppercase tracking-wider font-bold">
                <TrendingUp className="w-3 h-3 text-teal-400" />
                Revenue Lift
              </div>
              <div className="text-base sm:text-xl font-black text-white font-mono mt-0.5">+76% APY</div>
              <div className="text-[8.5px] text-gray-400 truncate">Average Monthly Delta</div>
            </div>
            <div className="p-3 rounded-lg bg-[#061810]/80 border border-emerald-500/25">
              <div className="flex items-center justify-center gap-1.5 text-emerald-300 text-[9px] font-mono uppercase tracking-wider font-bold">
                <FileCheck className="w-3 h-3 text-emerald-300" />
                Audit Parity
              </div>
              <div className="text-base sm:text-xl font-black text-white font-mono mt-0.5">99.1%</div>
              <div className="text-[8.5px] text-gray-400 truncate">Lender Acceptance</div>
            </div>
            <div className="p-3 rounded-lg bg-[#061810]/80 border border-emerald-500/25">
              <div className="flex items-center justify-center gap-1.5 text-amber-400 text-[9px] font-mono uppercase tracking-wider font-bold">
                <Zap className="w-3 h-3 text-amber-400" />
                Time Reclaimed
              </div>
              <div className="text-base sm:text-xl font-black text-white font-mono mt-0.5">5 Days</div>
              <div className="text-[8.5px] text-gray-400 truncate">Per Contract Cycle</div>
            </div>
          </div>
        </div>

        {/* Interactive Division Dossier Modal for Yonas Management Inc. */}
        <AnimatePresence>
          {showDossierModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-xl">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.25 }}
                className="w-full max-w-3xl rounded-2xl bg-gradient-to-br from-[#062016] via-[#071322] to-[#02050c] border-2 border-emerald-400/60 shadow-[0_0_80px_rgba(16,185,129,0.35)] relative overflow-hidden max-h-[90vh] flex flex-col"
              >
                {/* Modal Header */}
                <div className="p-6 border-b border-emerald-500/25 flex items-center justify-between relative z-10 bg-[#061e14]/90">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                      <Car className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-black text-emerald-400 uppercase tracking-widest">
                          DIVISION 01 // EXECUTIVE DOSSIER
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-display font-black text-white tracking-tight">
                        Yonas Management Inc.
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
                    <h4 className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-black mb-2 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5" /> Division Mandate &amp; Operational Vanguard
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                      Yonas Management Inc. is the operational flagship of Yonas Global Group LLC. The division restructures friction-heavy automotive dealership workflows, manages wholesale vehicle pipelines, and streamlines lender and vendor handoffs to safeguard capital velocity and prevent dealer reserve chargebacks.
                    </p>
                  </div>

                  {/* Core Metrics Quad */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3 rounded-lg bg-[#04140d] border border-emerald-500/25">
                      <div className="text-[9px] font-mono text-emerald-400 uppercase">Funding Speed</div>
                      <div className="text-lg font-black text-white font-mono mt-0.5">3 Days</div>
                      <div className="text-[8px] text-gray-400">Compressed from 8 days</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#04140d] border border-emerald-500/25">
                      <div className="text-[9px] font-mono text-teal-400 uppercase">Revenue Expansion</div>
                      <div className="text-lg font-black text-white font-mono mt-0.5">+76% APY</div>
                      <div className="text-[8px] text-gray-400">Observed monthly client delta</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#04140d] border border-emerald-500/25">
                      <div className="text-[9px] font-mono text-emerald-300 uppercase">Audit Parity</div>
                      <div className="text-lg font-black text-white font-mono mt-0.5">99.1%</div>
                      <div className="text-[8px] text-gray-400">Lender compliance rate</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#04140d] border border-emerald-500/25">
                      <div className="text-[9px] font-mono text-amber-400 uppercase">Cycle Retrieved</div>
                      <div className="text-lg font-black text-white font-mono mt-0.5">5 Days</div>
                      <div className="text-[8px] text-gray-400">Reclaimed per contract</div>
                    </div>
                  </div>

                  {/* Operational Capabilities */}
                  <div>
                    <h4 className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-black mb-2">
                      Core Dealership Operating Disciplines
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-300 font-mono">
                      <div className="p-2.5 rounded bg-white/[0.03] border border-white/5 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Contract-to-Funding Pipeline Acceleration</span>
                      </div>
                      <div className="p-2.5 rounded bg-white/[0.03] border border-white/5 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Automated Compliance Workbook Protocols</span>
                      </div>
                      <div className="p-2.5 rounded bg-white/[0.03] border border-white/5 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Wholesale Auction &amp; Inventory Reconditioning</span>
                      </div>
                      <div className="p-2.5 rounded bg-white/[0.03] border border-white/5 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Vendor Master Service Agreement Realignment</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="p-4 sm:p-6 border-t border-emerald-500/25 bg-[#061e14]/90 flex items-center justify-between gap-4">
                  <div className="text-[9px] font-mono text-gray-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Statutory Dealership Governance Verified</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowDossierModal(false);
                      onAction?.("Dealership Operations Management");
                    }}
                    className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-emerald-450 via-teal-400 to-emerald-500 hover:from-emerald-350 hover:to-teal-300 text-navy-950 font-black text-xs font-mono tracking-widest uppercase transition-all shadow-lg shadow-emerald-500/25 cursor-pointer transform hover:scale-[1.02]"
                  >
                    Deploy Dealership Intake
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Dynamic Dual Panel Grid: Focus Areas & Operational Simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Left Block (Col Span 7): Focus Areas Tab Switcher & Dynamic Output */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            
            {/* Horizontal Sub-tabs selectors with clear IDs */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-6">
              {FOCUS_AREAS.map(area => {
                const Icon = area.icon;
                const isActive = activeTab === area.id;
                return (
                  <button
                    key={area.id}
                    id={`tab-yonas-mgmt-${area.id}`}
                    type="button"
                    onClick={() => setActiveTab(area.id)}
                    className={`p-3.5 rounded-lg border text-center flex flex-col items-center justify-between gap-2.5 transition-all select-none cursor-pointer duration-300 ${
                      isActive 
                        ? "bg-gradient-to-r from-[#062016] to-[#071324] border-emerald-400 text-emerald-100 shadow-[0_0_20px_rgba(16,185,129,0.25)] transform scale-[1.01]"
                        : "bg-navy-950/40 border-white/10 text-gray-400 hover:text-white hover:border-emerald-500/30 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className={`p-1 rounded ${isActive ? 'bg-emerald-400/20 text-emerald-300' : 'bg-white/5 text-gray-500'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[9px] font-mono font-bold tracking-tight block truncate w-full">
                      {area.title.split(" ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Card Container with Slide-up Animation */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="p-6 md:p-8 rounded-xl bg-gradient-to-br from-[#051811]/80 via-[#071324]/90 to-[#02050e] border border-emerald-500/30 flex-grow flex flex-col justify-between shadow-[0_8px_35px_rgba(16,185,129,0.12)] relative overflow-hidden"
              >
                {/* Laser top boundary inside card */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent pointer-events-none" />

                {/* Visual Watermark */}
                <span className="absolute right-6 top-6 text-7xl font-sans font-black text-emerald-400/5 pointer-events-none select-none uppercase tracking-tighter">
                  {selectedArea.id.substring(0, 4)}
                </span>

                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <span className="p-2.5 bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 rounded-lg shadow-sm">
                      {React.createElement(selectedArea.icon, { className: "w-5 h-5" })}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest font-black">DIVISION 01 // FOCUS SEGMENT</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide mt-0.5">{selectedArea.title}</h3>
                    </div>
                  </div>

                  <p className="text-[11px] font-mono text-emerald-300/90 uppercase tracking-wider mb-4 border-b border-white/5 pb-3">
                    // {selectedArea.tagline}
                  </p>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-bold mb-1.5">Segment Overview</h4>
                      <p className="text-xs text-gray-200 font-light leading-relaxed">
                        {selectedArea.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold mb-1.5">System Objectives &amp; Direct targets</h4>
                      <p className="text-xs text-gray-200 font-light leading-relaxed">
                        {selectedArea.detailedTarget}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-[10px] font-mono text-gold-400 uppercase tracking-widest font-bold mb-1.5">Observed Outcomes &amp; Client Results</h4>
                      <p className="text-xs text-gray-150 font-normal leading-relaxed bg-[#061e15]/60 p-4 border border-emerald-500/20 rounded-lg italic">
                        "{selectedArea.results}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sub features / steps row */}
                <div className="mt-8 pt-6 border-t border-emerald-500/15 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedArea.bullets.map((b, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                      <span className="text-xs text-gray-300 font-light font-mono">{b}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Block (Col Span 5): Live Dealership Operational Growth Simulator */}
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-xl bg-gradient-to-br from-[#062016]/85 via-[#081525]/90 to-[#020610] border-2 border-emerald-500/40 shadow-[0_8px_40px_rgba(16,185,129,0.18)] flex flex-col justify-between relative overflow-hidden">
            {/* Top laser accent */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_rgba(16,185,129,0.9)] pointer-events-none" />
            
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/70 border border-emerald-400/40 text-[9px] font-mono text-emerald-300 font-bold mb-5 shadow-sm">
                <LineChart className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span>OPERATIONAL CAPITAL VELOCITY ENGINE // V2.2</span>
              </div>

              <h3 className="text-lg font-bold text-white mb-2">Configure Baseline Assets</h3>
              <p className="text-xs text-gray-300 font-light leading-relaxed mb-6">
                Adjust baseline metrics below to observe how restructuring operational bottlenecks, 
                streamlining software handoffs, and managing floor-plan agreements accelerate overall deal volumes.
              </p>

              {/* Scenario Toggle Switch */}
              <div className="bg-[#041410]/80 border border-emerald-500/30 rounded-lg p-3 mb-6 flex items-center justify-between gap-3 shadow-inner">
                <div className="flex flex-col">
                  <span className="text-[8px] font-mono text-emerald-400 uppercase font-black tracking-widest">Growth Scenario</span>
                  <span className="text-[10px] text-gray-200 font-medium">
                    {growthScenario === "aggressive" ? "Aggressive (+76% APY)" : "Stable Model (+38% APY)"}
                  </span>
                </div>
                
                <div 
                  id="scenario-switch-container"
                  onClick={() => setGrowthScenario(prev => prev === "aggressive" ? "stable" : "aggressive")}
                  className="relative h-7 w-28 bg-[#050914] border border-white/10 rounded-full p-1 cursor-pointer select-none flex items-center justify-between text-[9px] font-mono font-bold"
                >
                  {/* Sliding high-contrast highlight background pill */}
                  <motion.div
                    className="absolute top-1 bottom-1 rounded-full bg-gold-400"
                    layout
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    style={{
                      left: growthScenario === "stable" ? "4px" : "56px",
                      width: "52px"
                    }}
                  />
                  <span className={`z-10 w-1/2 text-center transition-colors duration-200 ${growthScenario === "stable" ? "text-navy-950" : "text-gray-400"}`}>
                    STABLE
                  </span>
                  <span className={`z-10 w-1/2 text-center transition-colors duration-200 ${growthScenario === "aggressive" ? "text-navy-950" : "text-gray-400"}`}>
                    AGGR.
                  </span>
                </div>
              </div>

              <div className="space-y-6">
                
                {/* 1. Baseline Monthly Revenue */}
                <div>
                  <div className="flex justify-between font-mono text-[10px] text-gray-400 mb-2">
                    <span className="uppercase font-bold">CURRENT MONTHLY REVENUE</span>
                    <span className="text-white font-bold">${baselineMonthlyRevenue.toLocaleString()} / mo</span>
                  </div>
                  <input
                    id="slider-yonas-mgmt-revenue"
                    type="range"
                    min="100000"
                    max="3000000"
                    step="50000"
                    value={baselineMonthlyRevenue}
                    onChange={(e) => setBaselineMonthlyRevenue(Number(e.target.value))}
                    className="w-full accent-gold-550 cursor-pointer h-1.5 bg-[#0a101f] rounded-full appearance-none"
                  />
                  <div className="flex justify-between text-[8px] font-mono text-gray-500 mt-1">
                    <span>$100K Baseline</span>
                    <span>$3.0M Max Group</span>
                  </div>
                </div>

                {/* 2. Bottleneck funding Delay Slide */}
                <div>
                  <div className="flex justify-between font-mono text-[10px] text-gray-400 mb-2">
                    <span className="uppercase font-bold">INITIAL FUNDING CYCLE DELAY</span>
                    <span className="text-white font-bold">{delayDays} business days</span>
                  </div>
                  <input
                    id="slider-yonas-mgmt-delay"
                    type="range"
                    min="3"
                    max="20"
                    step="1"
                    value={delayDays}
                    onChange={(e) => setDelayDays(Number(e.target.value))}
                    className="w-full accent-gold-550 cursor-pointer h-1.5 bg-[#0a101f] rounded-full appearance-none"
                  />
                  <div className="flex justify-between text-[8px] font-mono text-gray-500 mt-1">
                    <span>3 Days (Fast)</span>
                    <span>20 Days (Severe Bottlenecks)</span>
                  </div>
                </div>

                {/* 3. Vendor Alignment Quality buttons */}
                <div>
                  <span className="block font-mono text-[9px] text-gray-400 mb-2.5 uppercase tracking-widest font-bold">VENDOR RELATIONSHIP & SOFTWARE SEGMENT ALIGNMENT</span>
                  <div className="grid grid-cols-3 gap-2 bg-[#090e1b] p-1.5 rounded-lg border border-white/5">
                    {[
                      { key: "low", label: "Friction-Heavy" },
                      { key: "medium", label: "Coordinated" },
                      { key: "aligned", label: "Yonas Seamless" }
                    ].map(opt => (
                      <button
                        key={opt.key}
                        id={`btn-yonas-mgmt-vendor-${opt.key}`}
                        type="button"
                        onClick={() => setVendorClarity(opt.key as "low" | "medium" | "aligned")}
                        className={`py-1 text-[10px] font-mono rounded transition-all select-none cursor-pointer text-center ${
                          vendorClarity === opt.key
                            ? "bg-gold-550 text-navy-950 font-bold shadow-md"
                            : "text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Interactive Cost performance bar representation of improvement */}
                <div className="bg-[#0c1426]/60 border border-white/5 rounded-lg p-3.5 font-mono text-[9px] space-y-2.5">
                  <div className="flex justify-between text-gray-400">
                    <span className="uppercase tracking-wider font-bold">VELOCITY METRIC SCALING INDEX</span>
                    <span className="text-gold-400 font-extrabold">+{Math.round((averageGrowthRatio - 1) * 100)}% CAPACITY ENABLED</span>
                  </div>
                  <div className="h-1.5 w-full bg-navy-950 rounded-full overflow-hidden flex relative">
                    <motion.div 
                      layout
                      style={{ width: `${(baselineMonthlyRevenue / 3000000) * 100}%` }}
                      transition={{ type: "spring", stiffness: 80, damping: 15 }}
                      className="h-full bg-[#00F0FF] rounded-l-full"
                    />
                    <motion.div 
                      layout
                      style={{ width: `${Math.min(100 - (baselineMonthlyRevenue / 3000000)*100, Math.round((averageGrowthRatio - 1) * 100))}%` }}
                      transition={{ type: "spring", stiffness: 80, damping: 15 }}
                      className="h-full bg-gradient-to-r from-gold-600 to-gold-400 rounded-r-full"
                    />
                  </div>
                  <div className="flex justify-between text-[8px] text-gray-500">
                    <span>Baseline Vol: ${Math.round(animatedRevenue).toLocaleString()}</span>
                    <span>Yonas Goal: ${Math.round(simulatedOptimizedRevenue).toLocaleString()}</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Simulated outputs */}
            <div className="pt-6 border-t border-emerald-500/20 space-y-4 mt-6">
              
              <div className="bg-gradient-to-r from-[#062016]/90 to-[#071426] p-4 rounded-xl border border-emerald-400/40 shadow-[0_0_20px_rgba(16,185,129,0.15)] flex items-center gap-3.5">
                <div className="p-2.5 rounded-lg bg-emerald-400/20 border border-emerald-400/30 text-emerald-300">
                  <TrendingUp className="w-5 h-5 shrink-0" />
                </div>
                <div>
                  <span className="text-[8px] font-mono text-emerald-300 uppercase tracking-widest font-black block">SIMULATED REVENUE IMPROVEMENT</span>
                  <p className="text-xl font-black font-mono text-emerald-300 tracking-tight">
                    +${revenueGain.toLocaleString()} <span className="text-xs text-emerald-400/80 font-normal">/ month</span>
                  </p>
                  <span className="text-[8.5px] text-gray-300 block mt-0.5 font-mono">
                    Expected Optimized Volume: <strong className="text-white font-bold">${simulatedOptimizedRevenue.toLocaleString()}</strong>
                  </span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#171206]/90 to-[#0d1627] p-4 rounded-xl border border-gold-400/40 shadow-[0_0_20px_rgba(234,179,8,0.12)] flex items-center gap-3.5">
                <div className="p-2.5 rounded-lg bg-gold-400/20 border border-gold-400/30 text-gold-300">
                  <Clock className="w-5 h-5 shrink-0" />
                </div>
                <div>
                  <span className="text-[8px] font-mono text-gold-400 uppercase tracking-widest font-black block">FUNDING &amp; WORKFLOW CYCLE ACCELERATION</span>
                  <p className="text-sm font-bold font-mono text-gold-200">
                    {initialFundingTime} days down to <span className="text-white text-base font-extrabold">{optimizedFundingTime} days</span>
                  </p>
                  <span className="text-[8.5px] text-[#00F0FF] uppercase font-black tracking-widest block mt-0.5">
                    ⚡ {fundingDaysSaved} BUSINESS DAYS RETRIEVED PER DEAL
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* Interactive Growth Trajectory Chart Module */}
        <motion.div 
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mt-8 border-2 border-emerald-500/30 rounded-2xl bg-gradient-to-br from-[#051811]/70 via-[#071324]/80 to-[#02050f] p-6 md:p-8 relative overflow-hidden shadow-[0_8px_40px_rgba(16,185,129,0.14)]"
        >
          {/* Laser top boundary inside chart container */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_rgba(16,185,129,0.8)] pointer-events-none" />

          <div className="flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-center mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-emerald-950/70 border border-emerald-400/40 text-[9px] font-mono tracking-widest text-emerald-300 font-bold mb-3 uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>INTERACTIVE MODEL ANALYSIS // DIVISION 01</span>
              </div>
              <h3 className="text-2xl font-bold text-white font-sans tracking-tight">
                12-Month Cumulative Revenue Projection
              </h3>
              <p className="text-xs text-gray-300 font-light mt-1">
                Visualizing compounding organic baseline versus Yonas Restructured pipeline acceleration over a one-year expansion timeline.
              </p>
            </div>
            
            {/* Legend / Metrics summary indicators */}
            <div className="flex flex-wrap gap-4 font-mono text-[10px]">
              <div className="flex items-center gap-2 bg-[#061e15]/80 border border-emerald-500/30 px-3.5 py-1.5 rounded-lg shadow-sm">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                <span className="text-emerald-300 font-bold">Yonas Target:</span>
                <span className="text-white font-bold">${Math.round(simulatedOptimizedRevenue).toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2 bg-[#071426]/80 border border-[#00F0FF]/30 px-3.5 py-1.5 rounded-lg shadow-sm">
                <div className="w-2.5 h-2.5 rounded-full bg-[#00F0FF] shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
                <span className="text-[#00F0FF]">Baseline Target:</span>
                <span className="text-white font-bold">${Math.round(animatedRevenue).toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2 bg-emerald-900/30 border border-emerald-400/40 px-3.5 py-1.5 rounded-lg shadow-sm">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-emerald-300">Peak Gain:</span>
                <span className="text-emerald-300 font-black">+{((averageGrowthRatio - 1) * 100).toFixed(1)}%</span>
              </div>
            </div>
          </div>

          {/* Interactive Recharts Area/Line Chart */}
          <motion.div 
            animate={{ height: chartHeight }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="w-full bg-[#060a15]/55 border border-white/5 rounded-lg p-4 relative overflow-hidden"
          >
            {/* Smooth Framer-Motion Background Volume Bars (Aura Tracker) */}
            <div className="absolute inset-x-12 bottom-12 top-10 flex justify-between items-end pointer-events-none opacity-20 z-0 select-none">
              {trajectoryData.map((data, idx) => {
                // Calculate percentages based on maximum potential revenue (3,000,000 baseline * 1.76 scenario = ~5.28M)
                const maxPotential = 3000000 * 1.76;
                const percentYonas = Math.min(100, Math.max(4, (data["Yonas Restructured"] / maxPotential) * 100));
                const percentBaseline = Math.min(100, Math.max(4, (data["Standard Baseline"] / maxPotential) * 100));

                return (
                  <div key={idx} className="flex-1 flex gap-[3px] h-full items-end mx-1 justify-center max-w-[20px]">
                    {/* Standard Baseline Column */}
                    <motion.div
                      initial={{ height: "0%" }}
                      animate={{ height: `${percentBaseline}%` }}
                      transition={{ type: "spring", stiffness: 130, damping: 20, mass: 0.8 }}
                      className="w-1.5 bg-cyan-400 rounded-t-sm"
                    />
                    {/* Yonas Pathway Column */}
                    <motion.div
                      initial={{ height: "0%" }}
                      animate={{ height: `${percentYonas}%` }}
                      transition={{ type: "spring", stiffness: 130, damping: 20, mass: 0.8 }}
                      className="w-1.5 bg-gold-400 rounded-t-sm"
                    />
                  </div>
                );
              })}
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={trajectoryData}
                margin={{ top: 15, right: 15, left: 10, bottom: 5 }}
              >
                <defs>
                  <linearGradient id="colorYonasTraj" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#bf9c4e" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#bf9c4e" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorBaselineTraj" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00F0FF" stopOpacity={0.12} />
                    <stop offset="95%" stopColor="#00F0FF" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis 
                  dataKey="monthName" 
                  stroke="rgba(255,255,255,0.25)" 
                  fontSize={10} 
                  fontFamily="monospace"
                  tickLine={false}
                  axisLine={{ stroke: 'rgba(255,255,255,0.05)' }}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.25)" 
                  fontSize={10} 
                  fontFamily="monospace" 
                  tickLine={false}
                  axisLine={{ stroke: 'rgba(255,255,255,0.05)' }}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const yonasVal = payload[0].value as number;
                      const baseVal = payload[1].value as number;
                      const currentDiff = yonasVal - baseVal;
                      const incPercent = (((yonasVal / (baseVal || 1)) * 100) - 100).toFixed(1);
                      return (
                        <div className="bg-[#0b1429]/95 border border-white/10 p-3.5 rounded shadow-2xl font-mono text-[9px] space-y-2 max-w-[220px]">
                          <p className="text-white font-bold text-[10px] border-b border-white/5 pb-1">{label}</p>
                          <div className="space-y-1">
                            <div className="flex justify-between gap-4">
                              <span className="text-[#bf9c4e] font-bold">Yonas System:</span>
                              <span className="text-white font-bold">${yonasVal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between gap-4">
                              <span className="text-[#00F0FF]">Baseline Organics:</span>
                              <span className="text-white">${baseVal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between gap-4 border-t border-white/5 pt-1.5 mt-1 text-emerald-400">
                              <span>Sustained Delta:</span>
                              <span className="font-extrabold">+${currentDiff.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between gap-4 text-emerald-300">
                              <span>Cumulative Lift:</span>
                              <span>+{incPercent}%</span>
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
                  dataKey="Yonas Restructured"
                  stroke="#bf9c4e"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorYonasTraj)"
                  activeDot={{ r: 5, stroke: '#bf9c4e', strokeWidth: 1.5, fill: '#040711' }}
                />
                <Area
                  type="monotone"
                  dataKey="Standard Baseline"
                  stroke="#00F0FF"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  fillOpacity={1}
                  fill="url(#colorBaselineTraj)"
                  activeDot={{ r: 4, stroke: '#00F0FF', strokeWidth: 1, fill: '#040711' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>
          
          <div className="flex items-center gap-1.5 text-gray-500 font-mono text-[8px] mt-3">
            <span className="w-1.5 h-1.5 bg-gold-400 rounded-full animate-pulse" />
            <span>Interactive Simulator Component updates in real-time as current monthly revenue sliders adjust.</span>
          </div>
        </motion.div>

        {/* ========================================================= */}
        {/* SUCCESS METRICS: OPERATIONS & DEALERSHIP BENCHMARKS */}
        {/* ========================================================= */}
        <SuccessMetricsSection 
          sectionId="management-success-metrics"
          divisionBadge="Yonas Management Inc. • Empirical Operations Ledger"
          title="Operations & Dealership Success Metrics"
          subtitle="Empirical proof of contract turnaround compression, 100% compliance audit clearance, and scalable monthly gross revenue lift across active dealership client networks."
          themeColor="gold"
          onExploreAction={() => onAction?.("Dealership Operations Management")}
          actionButtonLabel="Audit Dealership Pipeline"
          kpis={[
            {
              id: "funding-velocity",
              keyLabel: "Key Metric 01",
              title: "Contract-to-Funding Velocity",
              value: "3.2",
              unit: "Days",
              comparisonText: "-62% vs 8.4d industry dealership average",
              description: "Accelerated funding clearance via pre-audited deal jackets and automated lender portal reconciliation.",
              icon: Clock,
              chartType: "area",
              chartTitle: "Contract-to-Funding Turnaround Velocity (Days to Cash Receipt)",
              chartSubtitle: "Average business days from borrower contract execution to cash funding in dealer bank account.",
              chartData: [
                { period: "M1", yonasManaged: 3.8, industryAvg: 8.5 },
                { period: "M2", yonasManaged: 3.6, industryAvg: 8.4 },
                { period: "M3", yonasManaged: 3.4, industryAvg: 8.6 },
                { period: "M4", yonasManaged: 3.2, industryAvg: 8.3 },
                { period: "M5", yonasManaged: 3.1, industryAvg: 8.5 },
                { period: "M6", yonasManaged: 3.2, industryAvg: 8.4 }
              ],
              series: [
                { dataKey: "yonasManaged", name: "Yonas Managed Turnaround", color: "#E5B842", fillOpacity: 0.45, unit: "d" },
                { dataKey: "industryAvg", name: "Standard Unassisted Peer Avg", color: "#64748B", fillOpacity: 0.15, unit: "d" }
              ],
              yAxisUnit: "d",
              yAxisDomain: [0, 10]
            },
            {
              id: "compliance-clearance",
              keyLabel: "Key Metric 02",
              title: "Compliance Audit Clearance Rate",
              value: "99.8%",
              unit: "First-Pass",
              comparisonText: "Zero regulatory infractions across 1,200+ deal audits",
              description: "Full DMV, FTC safeguarding, and lender stip verification prior to contract submittal.",
              icon: ShieldCheck,
              chartType: "bar",
              chartTitle: "First-Pass Compliance & Stipulation Clearance Rate",
              chartSubtitle: "Percentage of deal folders cleared without lender kickbacks or missing documents.",
              chartData: [
                { period: "Q1", complianceRate: 98.9, benchmark: 74.2 },
                { period: "Q2", complianceRate: 99.4, benchmark: 75.8 },
                { period: "Q3", complianceRate: 99.7, benchmark: 76.1 },
                { period: "Q4", complianceRate: 99.8, benchmark: 76.5 }
              ],
              series: [
                { dataKey: "complianceRate", name: "Yonas Audit Clearance (%)", color: "#10B981", unit: "%" },
                { dataKey: "benchmark", name: "Industry Standard Baseline (%)", color: "#64748B", unit: "%" }
              ],
              yAxisUnit: "%",
              yAxisDomain: [60, 100]
            },
            {
              id: "revenue-lift",
              keyLabel: "Key Metric 03",
              title: "Average Monthly Revenue Lift",
              value: "+76.4%",
              unit: "Growth",
              comparisonText: "Empirical lift in dealership gross sales post-onboarding",
              description: "Generated through structured inventory reconditioning pipelines and synchronized CRM tracking.",
              icon: TrendingUp,
              chartType: "line",
              chartTitle: "Dealership Gross Monthly Revenue Trajectory (Indexed)",
              chartSubtitle: "Indexed monthly gross profitability following Yonas operational blueprint implementation.",
              chartData: [
                { period: "Mo 1", revenueIndex: 100, peerIndex: 100 },
                { period: "Mo 2", revenueIndex: 118, peerIndex: 102 },
                { period: "Mo 3", revenueIndex: 135, peerIndex: 104 },
                { period: "Mo 4", revenueIndex: 152, peerIndex: 105 },
                { period: "Mo 5", revenueIndex: 168, peerIndex: 106 },
                { period: "Mo 6", revenueIndex: 176, peerIndex: 107 }
              ],
              series: [
                { dataKey: "revenueIndex", name: "Yonas Managed Partner (Index 100)", color: "#00F0FF", unit: "pts" },
                { dataKey: "peerIndex", name: "Unassisted Peer Baseline (Index 100)", color: "#64748B", unit: "pts" }
              ],
              yAxisUnit: "pts",
              yAxisDomain: [90, 190]
            }
          ]}
        />

        {/* ========================================================= */}
        {/* THREE STEPS TO GET STARTED: OPERATIONS & DEALERSHIP ROADMAP */}
        {/* ========================================================= */}
        <StepProgressIndicator 
          sectionId="management-three-steps"
          badgeText="Three Steps to Get Started • Dealership Onboarding Track"
          title="Three Steps to Get Started"
          subtitle="A structured 3-phase roadmap from initial operational diagnosis to 3-day funding acceleration and scalable revenue expansion. Hover or click each milestone for real-time interactive progress animations and operational feedback."
          steps={MANAGEMENT_START_STEPS}
          themeColor="gold"
          actionButtonLabel="Initiate Onboarding"
          onAction={() => onAction?.("Dealership Operations Management")}
        />

        {/* ========================================================= */}
        {/* COMPLIANCE & REGULATORY SECTION: FTC, DMV & CONSUMER PROTECTION */}
        {/* ========================================================= */}
        <ComplianceRegulatorySection 
          sectionId="management-compliance-regulatory"
          badgeText="Dealership Regulatory Oversight & Consumer Protection"
          title="Compliance & Regulatory Standards:"
          titleHighlight="FTC Safeguards, DMV Licensing & FACTA Protection"
          subtitle="Yonas Management Inc. maintains strict adherence to federal and state dealership regulatory mandates, insulating dealer principals from statutory fines, licensing disputes, and consumer privacy infractions."
          themeColor="gold"
          legalNotice="All dealership operating workflows are architected in compliance with 16 CFR Part 314, federal Truth in Lending disclosures, and state motor vehicle board statutes. Annual third-party audits ensure zero compliance drift across managed dealership networks."
          standards={[
            {
              id: "ftc-safeguards",
              shortTitle: "FTC Safeguards Rule",
              badgeLabel: "Mandatory Federal Rule",
              codification: "16 CFR Part 314",
              governingStatute: "Gramm-Leach-Bliley Act (GLBA)",
              regulatoryAuthority: "Federal Trade Commission (FTC)",
              fiduciaryCommitment: "We implement multi-factor authentication, dealership customer NPI data encryption, and qualified individual compliance protocols across all dealership DMS and CRM records.",
              summary: "Mandates non-banking financial institutions, including automotive dealerships, to safeguard customer Non-Public Personal Information (NPI) through comprehensive physical, technical, and administrative security programs.",
              rules: [
                "Continuous monitoring and encryption of all customer financial disclosures",
                "Qualified security coordinator designation and multi-factor authentication",
                "Annual vendor compliance risk assessments and breach incident response plans"
              ],
              borrowerProtections: [
                "Customer credit applications strictly protected under 256-bit AES encryption",
                "Zero unauthorized sharing or reselling of borrower personal identification",
                "Guaranteed privacy notice delivery at time of credit submission"
              ],
              verificationMetric: { label: "Safeguards Audit", value: "100% Compliant" },
              icon: Lock
            },
            {
              id: "dmv-licensing",
              shortTitle: "DMV Title & Licensing",
              badgeLabel: "State Statutory Authority",
              codification: "49 CFR Part 565 / State Codes",
              governingStatute: "State Motor Vehicle Dealer Licensing Acts",
              regulatoryAuthority: "State DMV & Auto Licensing Boards",
              fiduciaryCommitment: "Guarantees rapid, auditable lien-holder verification, title perfected delivery, and odometer fraud protection on every inventory transaction.",
              summary: "Enforces strict dealer license maintenance, consignment agreement compliance, and prompt title transfers to eliminate consumer delivery delays and legal repossession disputes.",
              rules: [
                "Prompt title processing within mandated 30-day statutory window",
                "Verified VIN inspection and federal odometer disclosure certifications",
                "Proper wholesale vs retail dealer plate tracking and insurance bonding"
              ],
              borrowerProtections: [
                "Protection against undisclosed salvage, flood, or lemon title histories",
                "Clear title guarantee with immediate electronic lien verification",
                "Surety bond backing on all licensed dealer operations"
              ],
              verificationMetric: { label: "Title Turnaround", value: "Within 72 Hours" },
              icon: FileCheck
            },
            {
              id: "facta-red-flags",
              shortTitle: "Red Flags & Truth in Lending",
              badgeLabel: "Identity Fraud Prevention",
              codification: "16 CFR § 681.1 / 15 U.S.C. § 45",
              governingStatute: "Fair & Accurate Credit Transactions Act (FACTA)",
              regulatoryAuthority: "Federal Trade Commission (FTC) & CFPB",
              fiduciaryCommitment: "Proactively identifies red flags for identity theft and eliminates deceptive lease or finance payment advertising before deals are presented to consumers.",
              summary: "Requires comprehensive written Identity Theft Prevention Programs (ITPP) to detect, prevent, and mitigate identity fraud in connection with covered dealership financing accounts.",
              rules: [
                "Multi-point consumer identity verification prior to credit extension",
                "Address discrepancy resolution and suspicious document detection",
                "Transparent disclosure of all dealer fees, APRs, and cash-down requirements"
              ],
              borrowerProtections: [
                "Zero deceptive bait-and-switch pricing or hidden finance markups",
                "Immediate alert protocols for synthetic identity or stolen credit data",
                "Guaranteed adverse action notice delivery with consumer credit score disclosure"
              ],
              verificationMetric: { label: "ID Verification", value: "Zero Infractions" },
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
          className="mt-16 p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-[#062016] via-[#081525] to-[#02050f] border-2 border-emerald-400/50 relative overflow-hidden group shadow-[0_0_55px_rgba(16,185,129,0.22)]"
        >
          {/* Dual laser accent lines */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_rgba(16,185,129,0.9)]" />
          <div className="absolute -top-[1px] left-1/4 right-1/4 h-[1px] bg-emerald-300 blur-[1px]" />
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.18),transparent_70%)] pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-teal-500/10 rounded-full blur-[80px] pointer-events-none animate-pulse" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-emerald-950/80 border border-emerald-400/40 text-[9px] font-mono tracking-widest text-emerald-300 font-black uppercase mb-4 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                <span>DIVISION 01 INTAKE // ACCELERATE OPERATIONAL CASH FLOWS</span>
              </div>
              <h3 className="font-sans font-black text-2xl sm:text-3xl text-white tracking-tight mb-3">
                Compress Your Contract-to-Funding Cycle from 8 Days to 3
              </h3>
              <p className="text-xs sm:text-sm text-gray-200 font-light leading-relaxed">
                Yonas Management Inc. eliminates friction in dealership administrative pipelines. By applying our battle-tested, customized compliance workbooks, clients reclaim an average of 5 business days per transaction and permanently safeguard their working capital velocity.
              </p>
            </div>
            <div className="flex-shrink-0 flex items-center">
              <button
                type="button"
                onClick={() => onAction?.("Dealership Operations Management")}
                className="w-full md:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-emerald-450 via-teal-400 to-emerald-500 hover:from-emerald-350 hover:to-teal-300 text-navy-950 font-black text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2.5 shadow-xl shadow-emerald-500/30 hover:shadow-emerald-400/50 cursor-pointer transform group-hover:scale-[1.02]"
              >
                <span>Start Business Onboarding</span>
                <ArrowRight className="w-4 h-4 text-navy-950 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Executive Inquiry FAQ Accordion */}
        <ExecutiveInquiryAccordion divisionId="yonas-management" />

        {/* Detailed Compliance & Variance Statement */}
        <div className="mt-16 border border-white/5 rounded-lg bg-navy-950/40 p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            
            <div className="p-3 bg-gold-400/5 border border-gold-500/20 text-[#bf9c4e] rounded-lg">
              <Info className="w-8 h-8" />
            </div>

            <div className="flex-grow">
              <h4 className="text-xs font-mono font-black tracking-widest text-white uppercase mb-2">
                Operational Variance, Constraints & Compliance Disclosures
              </h4>
              <p className="text-xs text-gray-300 font-light leading-relaxed">
                Yonas Management Inc. delivers operational structure to help businesses operate with greater clarity, 
                clarified leadership, proper accountability, and administrative safety, boosting dealership monthly revenue 
                by an average of 76%. However, results vary significantly based on dealership size, inventory type, market conditions, 
                lender relationships, staffing, pricing strategy, customer demand, and the level of operational implementation. 
                Our workflows are entirely compliant-conscious and customized to match regional franchise or independent regulations.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
