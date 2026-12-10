import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Briefcase, 
  Coins, 
  Cpu, 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  FileText, 
  Building2, 
  Compass,
  Zap,
  Activity
} from "lucide-react";

interface ActionOutcomesPortalProps {
  onNavigationAction: (serviceName: string) => void;
}

export default function ActionOutcomesPortal({ onNavigationAction }: ActionOutcomesPortalProps) {
  const [activeTab, setActiveTab] = useState<string>("analysis");

  const portalOptions = [
    {
      id: "analysis",
      ctaLabel: "Get a Performance Analysis",
      portalBadge: "DIAGNOSTICS PROFILER V1.8",
      title: "P&L Performance Audit Engine",
      subHeading: "Provided AI-powered insights that identified margin leaks.",
      outcomeHighlight: "YonaAnalytica AI Audit Portal",
      outcomeDetail: "Our team deploys YonaAnalytica proprietary analysis models to examine P&L metrics, identifying unoptimized operational spending, legacy system friction, and leaks that directly burden net profit margins.",
      statNumber: "14.2%",
      statLabel: "Average Margin Recovery Identified",
      features: [
        "Identifies localized margin leaks & corporate cost pressures",
        "P&L structural sanity audits for multi-state operations",
        "Real-time diagnostic report generated securely via encrypted PDF"
      ],
      buttonText: "Launch Portfolio Diagnostics",
      serviceTarget: "YonaAnalytica AI Reporting Structures"
    },
    {
      id: "onboarding",
      ctaLabel: "Start Business Onboarding",
      portalBadge: "FIDUCIARY CONTROL DECK",
      title: "Corporate Management Intake",
      subHeading: "Supported dealership onboarding and workflow improvement.",
      outcomeHighlight: "Yonas Management Inc. Operations System",
      outcomeDetail: "We eliminate the operational bottlenecks that delay dealership capital cycles. Our specialized intake structure reduces initial funding cycles, freeing up critical liquidity and boosting transactional throughput.",
      statNumber: "5 Days",
      statLabel: "Average Speed-to-Funding Savings",
      features: [
        "Cuts dealership bottlenecks from 8 days to an average of 3 days",
        "Standardized compliance integration blueprints for new staff",
        "Automated vendor reconciliation pipelines"
      ],
      buttonText: "Initiate Intake Registry",
      serviceTarget: "Dealership Operations Management"
    },
    {
      id: "funding",
      ctaLabel: "Request Funding Support",
      portalBadge: "LIQUIDITY PIPELINE",
      title: "Enterprise capital allocation pathways",
      subHeading: "Helped enterprise clients access working capital.",
      outcomeHighlight: "Yonas Enterprise LLC Allocations",
      outcomeDetail: "Unlock structured funding pathways. We specialize in configuring durable capital strategy architectures, enabling enterprises to gain secured credit allocations, enrich general liquidity reserves, and protect operating funds.",
      statNumber: "76% APY",
      statLabel: "Average Compound Revenue Gain",
      features: [
        "Direct routing to secure working capital credit structures",
        "Custom cash reserve building blueprints for expansion",
        "Asset-backed commercial pipeline allocations"
      ],
      buttonText: "Access Capital Support Portal",
      serviceTarget: "Commercial Capital Strategy & Funding"
    },
    {
      id: "financing",
      ctaLabel: "Configure Financing Pathways",
      portalBadge: "DIVERSIFIED MORTGAGES",
      title: "Diversified Asset & Property Underwriting",
      subHeading: "Assisted clients with residential, commercial, and automotive financing pathways.",
      outcomeHighlight: "Specialized Management Solutions",
      outcomeDetail: "Whether structuring complex DSCR multifamily loan files, optimizing HELOC parameters on luxury physical reserves, or establishing automotive flooring plans, YGG LLc directs specialized lending pathways.",
      statNumber: "1.25",
      statLabel: "Target DSCR Ratio Benchmarked",
      features: [
        "Residential first/second mortgage origination pipelines",
        "Debt Service Coverage Ratio (DSCR) commercial underwriting",
        "Integrated automotive financing parameters"
      ],
      buttonText: "Structure Loan Parameters",
      serviceTarget: "Real Estate Portfolio & DSCR Lending"
    },
    {
      id: "consultation",
      ctaLabel: "Schedule a Consultation",
      portalBadge: "YGG STRATEGIC HUB",
      title: "Sovereign Executive Advisory Session",
      subHeading: "Partner With Yonas Global Group.",
      outcomeHighlight: "Bespoke Sovereign Strategy Architecture",
      outcomeDetail: "Connect directly with our primary fiduciary consultants to map entire entity alignments under our safe umbrella ecosystem. We ensure strict risk separation, tax containment, and sovereign regulatory compliance.",
      statNumber: "100%",
      statLabel: "Fiduciary Risk Separation Ratio",
      features: [
        "Direct connection to private holding company directors",
        "Umbrella compliance modeling for asset protection",
        "Bespoke sovereign brand scaling strategies"
      ],
      buttonText: "Schedule Board Consultation",
      serviceTarget: "Sovereign Brand Identity & Campaigns"
    }
  ];

  const activeData = portalOptions.find(opt => opt.id === activeTab) || portalOptions[0];

  return (
    <section id="outcomes-hub" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#030612] via-[#050a1d] to-[#030612] border-t border-b border-white/5">
      
      {/* Decorative cyber grid backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-gold-400/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-electric-blue/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading with subtle professional display */}
        <div className="max-w-3xl mb-16">
          <span className="text-[10px] font-mono tracking-[0.3em] text-gold-400 uppercase font-semibold flex items-center gap-2">
            <Activity className="w-3 h-3 text-gold-400 animate-pulse" />
            Fiduciary & Consulting Hub
          </span>
          <h2 className="font-display font-medium text-3xl sm:text-4xl text-white mt-1.5 mb-4 tracking-tight leading-none">
            Empirical Pathways & Client Outcomes
          </h2>
          <p className="text-sm text-gray-450 font-light leading-relaxed">
            Select an action-oriented intake portal below to explore concrete, verified client outcomes and launch direct onboarding procedures securely managed by Yonas Global Group LLC.
          </p>
        </div>

        {/* Dynamic Bento-Grid Layout split into interactive controls and active details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: List of 5 action portals */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase block mb-1">
              Select Strategic Area of Intent
            </span>

            {portalOptions.map((opt) => {
              const isSelected = opt.id === activeTab;
              return (
                <button
                  key={opt.id}
                  onClick={() => setActiveTab(opt.id)}
                  className={`w-full text-left p-4.5 rounded transition-all duration-300 relative overflow-hidden group border cursor-pointer ${
                    isSelected
                      ? "bg-gradient-to-r from-[#0b132a] to-[#050917] border-gold-400/30 text-white"
                      : "bg-[#060b18]/60 border-white/5 text-gray-400 hover:border-white/10 hover:bg-[#080e22]/90"
                  }`}
                >
                  {/* Subtle active border light glow */}
                  {isSelected && (
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-gold-300 to-gold-550" />
                  )}
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <span className={`text-[8px] font-mono tracking-widest block uppercase mb-1 font-semibold ${isSelected ? "text-gold-300" : "text-gray-500"}`}>
                        {opt.portalBadge}
                      </span>
                      <h4 className={`text-sm font-bold tracking-wide transition-colors ${isSelected ? "text-white" : "group-hover:text-gray-200"}`}>
                        {opt.ctaLabel}
                      </h4>
                    </div>
                    <div className={`w-7 h-7 rounded flex items-center justify-center transition-all ${
                      isSelected ? "bg-gold-500/15 text-gold-300" : "bg-white/5 text-gray-500 group-hover:bg-white/10"
                    }`}>
                      <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? "translate-x-0.5" : "group-hover:translate-x-0.5"}`} />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: High-Impact Visual Representation of the Client Outcome */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-lg bg-gradient-to-br from-[#070d1e] to-[#04060d] border border-white/10 p-6 md:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-gold-500/5 to-transparent pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col justify-between h-full space-y-6"
                >
                  
                  {/* Upper Section of details */}
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="text-[9px] font-mono px-2.5 py-1 rounded bg-gold-400/5 border border-gold-400/20 text-gold-300 tracking-wider">
                        {activeData.portalBadge}
                      </span>
                      <span className="text-[9px] font-mono text-electric-blue flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-electric-blue animate-pulse" />
                        ACTIVE INTEGRATION STAGE
                      </span>
                    </div>

                    <h3 className="font-display font-semibold text-2xl text-white tracking-tight leading-snug">
                      {activeData.title}
                    </h3>
                    
                    <p className="text-sm text-gold-200/95 font-medium mt-2 mb-4 leading-relaxed italic border-l-2 border-gold-400/40 pl-3">
                      “{activeData.subHeading}”
                    </p>

                    <p className="text-xs text-gray-350 font-light leading-relaxed mb-6">
                      {activeData.outcomeDetail}
                    </p>

                    {/* Features list bullet points */}
                    <div className="space-y-3">
                      <span className="text-[10px] font-mono text-gray-500 uppercase block tracking-widest">Action Outcome Modules</span>
                      {activeData.features.map((feat, index) => (
                        <div key={index} className="flex items-start gap-2.5 text-xs text-gray-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="font-light">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Operational Metrics Block & Form-Preselection Target CTA */}
                  <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
                    {/* Empirical Statistics Indicator */}
                    <div className="flex items-center gap-3">
                      <div className="px-4 py-2.5 rounded bg-[#060b18] border border-white/5 flex flex-col justify-center">
                        <span className="text-2xl font-bold font-mono text-white tracking-tight flex items-center gap-0.5">
                          {activeData.statNumber}
                        </span>
                        <span className="text-[8px] font-mono tracking-wider text-gray-500 uppercase block mt-0.5 max-w-[150px] leading-tight">
                          {activeData.statLabel}
                        </span>
                      </div>
                    </div>

                    {/* Direct Dynamic CTA to intake form with auto preselection triggers */}
                    <button
                      onClick={() => onNavigationAction(activeData.serviceTarget)}
                      className="px-6 py-3.5 rounded bg-gradient-to-r from-gold-300 via-gold-400 to-gold-550 hover:from-gold-200 hover:to-gold-400 text-navy-950 font-bold text-xs tracking-widest uppercase transition-all shadow-xl shadow-gold-900/10 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>{activeData.buttonText}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-navy-950" />
                    </button>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
