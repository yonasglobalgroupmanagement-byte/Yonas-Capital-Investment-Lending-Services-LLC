import { useState } from "react";
import { SERVICES } from "../data";
import { ServiceDetail } from "../types";
import { Briefcase, Coins, ShieldCheck, Cpu, ArrowUpRight, Search, SlidersHorizontal, ArrowRight, Layers, FileSearch, Sparkles, CheckCircle2, Zap } from "lucide-react";
import ServiceBackgroundCanvas from "./ServiceBackgroundCanvas";
import { motion, AnimatePresence } from "motion/react";
import StepProgressIndicator, { StepItem } from "./StepProgressIndicator";
import SuccessMetricsSection, { SuccessMetricKPI } from "./SuccessMetricsSection";

interface ServicesGridProps {
  onAction?: (serviceName: string) => void;
}

export default function ServicesGrid({ onAction }: ServicesGridProps = {}) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = [
    { key: "all", label: "All Corporate Services" },
    { key: "management", label: "Operations & Management", icon: Briefcase },
    { key: "lending", label: "Lending & Financing", icon: Coins },
    { key: "branding", label: "Brand Strategy", icon: ShieldCheck },
    { key: "analytics", label: "AI Analytics", icon: Cpu }
  ];

  const filteredServices = SERVICES.filter((svc) => {
    const matchesCategory = activeCategory === "all" || svc.category === activeCategory || (activeCategory === "lending" && svc.category === "enterprise");
    const matchesSearch = svc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          svc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          svc.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const SERVICES_STEPS: StepItem[] = [
    {
      step: 1,
      phase: "Diagnostic Intake & Discovery",
      title: "Subsidiary Alignment & Scope Diagnostic",
      description: "Match enterprise operational bottlenecks, capital readiness, or predictive requirements against specialized Yonas subsidiary programs.",
      timeline: "Days 1 - 3",
      completionPercentage: 30,
      statusBadge: "Phase 1: Assessment",
      clarityInsight: "Triages enterprise needs directly into Dealership Operations, Lending Syndicates, or YonaAnalytica models.",
      deliverables: [
        "Executive requirement questionnaire",
        "Subsidiary vehicle match recommendation",
        "Institutional scope & milestone outline"
      ],
      icon: FileSearch
    },
    {
      step: 2,
      phase: "Fiduciary SLA & Architecture",
      title: "Service Architecture & Sovereign Ringfencing",
      description: "Formalize service-level agreements, data pipelines, and sovereign capital protocols tailored to institutional specifications.",
      timeline: "Days 4 - 8",
      completionPercentage: 65,
      statusBadge: "Phase 2: Formalization",
      clarityInsight: "Insulates cross-entity liability and defines measurable key performance deliverables upfront.",
      deliverables: [
        "Master services agreement (MSA)",
        "Security, compliance, & NDA clearing",
        "Dedicated subsidiary delivery mandate"
      ],
      icon: ShieldCheck
    },
    {
      step: 3,
      phase: "Live Subsidiary Deployment",
      title: "Execution, Continuous Auditing & Scaling",
      description: "Activate on-the-ground operational systems, liquidity funding conduits, or predictive models with unified holding board reporting.",
      timeline: "Day 9+",
      completionPercentage: 100,
      statusBadge: "Phase 3: Operational Scale",
      clarityInsight: "Delivers immediate quantifiable improvements in operational velocity, margins, or cost of capital.",
      deliverables: [
        "Live service activation & executive lead assignment",
        "Weekly performance audit checkpoints",
        "Direct escalation path to holding governance"
      ],
      icon: Sparkles
    }
  ];

  return (
    <section id="services" className="py-24 relative bg-[#040711]/15 overflow-hidden">
      
      {/* Interactive Background Canvas aligned with rendered services */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <ServiceBackgroundCanvas activeCategory={hoveredCategory || activeCategory} />
        {/* Soft edge-vignette to ensure pristine readability and focus */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#040711]/15 via-transparent to-[#040711]/25 opacity-75 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12">
          <div>
            <span className="text-[10px] font-mono tracking-[0.3em] text-gold-400 uppercase font-semibold">
              Corporate Portfolio
            </span>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-white mt-1">
              Subsidiary Services & Placements
            </h2>
            <p className="text-sm font-light text-gray-400 mt-2 max-w-xl">
              From administrative dealer operations to high-liquidity DSCR portfolios and AI strategy models, Yonas Global Group implements unified scale points.
            </p>
          </div>

          {/* Real-time search/filter inputs */}
          <div className="relative w-full md:w-80 mt-6 md:mt-0">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-500" />
            </span>
            <input
              type="text"
              placeholder="Search services, keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-navy-900/60 border border-white/10 rounded-full py-2.5 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-400 transition-colors"
            />
          </div>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-6 border-b border-white/5">
          <div className="flex items-center gap-2 text-xs font-mono text-gray-500 mr-4">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>CATEGORIES:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 rounded-lg text-xs font-medium tracking-wide transition-all cursor-pointer ${
                activeCategory === cat.key
                  ? "bg-gold-500/20 text-gold-200 border border-gold-400/60 font-semibold shadow-sm"
                  : "bg-navy-900/80 hover:bg-navy-800 text-gray-300 border border-white/5 hover:border-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services grid */}
        {filteredServices.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((svc, index) => {
                // Map colors & indicators based on service type
                const isGoldCategory = svc.category === "management" || svc.category === "branding";
                const accentBorder = isGoldCategory
                  ? "hover:border-gold-500/30 active:border-gold-550"
                  : "hover:border-electric-blue/30 active:border-electric-blue";

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -15 }}
                    transition={{ duration: 0.3 }}
                    key={svc.title}
                    onMouseEnter={() => setHoveredCategory(svc.category)}
                    onMouseLeave={() => setHoveredCategory(null)}
                    onClick={() => onAction?.(svc.title)}
                    className={`group p-6 rounded-xl bg-gradient-to-br from-[#080d1e] to-[#04060d] border border-white/5 transition-all duration-300 flex flex-col justify-between cursor-pointer interactive-card-hover interactive-beam ${accentBorder}`}
                  >
                    <div>
                      {/* Tags block */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {svc.tags.map((tg) => (
                          <span
                            key={tg}
                            className={`text-[8px] font-mono uppercase tracking-widest px-2 py-0.5 rounded interactive-stat-hover ${
                              isGoldCategory
                                ? "bg-gold-500/10 text-gold-300 border border-gold-500/15"
                                : "bg-electric-blue/10 text-blue-300 border border-electric-blue/15"
                            }`}
                          >
                            {tg}
                          </span>
                        ))}
                      </div>

                      <h4 className="font-display font-bold text-base text-white tracking-wide leading-snug group-hover:text-gold-200 transition-colors">
                        {svc.title}
                      </h4>

                      <p className="text-xs text-gray-400 font-light mt-3 leading-relaxed">
                        {svc.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500">
                      <span className="capitalize">Arm: {svc.category === 'enterprise' ? 'Enterprise LLC' : svc.category}</span>
                      <span className="text-gold-400 group-hover:text-electric-blue transition-colors flex items-center gap-1 font-semibold">
                        <span>Operational Blueprint</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-20 bg-navy-900/30 rounded border border-dashed border-white/5 font-mono text-xs text-gray-500">
            No active corporate placement programs match your query structure.
          </div>
        )}

        {/* ========================================================= */}
        {/* SUCCESS METRICS: SUBSIDIARY PLACEMENTS & SLA EXECUTION */}
        {/* ========================================================= */}
        <SuccessMetricsSection 
          sectionId="services-success-metrics"
          divisionBadge="Corporate Services Deck • Institutional Placement Ledger"
          title="Subsidiary Services & Placement Success Metrics"
          subtitle="Empirical proof of 99.7% on-time SLA fulfillment, 98.2% multi-year institutional client retention, and rapid 4.1-day intake-to-deployment velocity across active engagements."
          themeColor="cyan"
          onExploreAction={(kpiTitle) => onAction?.(kpiTitle)}
          actionButtonLabel="Deploy Subsidiary Arm"
          kpis={[
            {
              id: "sla-fulfillment",
              keyLabel: "Key Metric 01",
              title: "Service SLA Fulfillment Rate",
              value: "99.7%",
              unit: "On-Time",
              comparisonText: "Cross-subsidiary contract deliverables met on or ahead of schedule",
              description: "Enforces institutional milestone adherence from title delivery to complex commercial underwriting.",
              icon: CheckCircle2,
              chartType: "area",
              chartTitle: "Cross-Subsidiary SLA Fulfillment & Milestone Velocity",
              chartSubtitle: "Audited delivery completion rate across operational placement contracts.",
              chartData: [
                { period: "Q1", fulfillment: 99.1, standardSla: 84.5 },
                { period: "Q2", fulfillment: 99.4, standardSla: 85.2 },
                { period: "Q3", fulfillment: 99.6, standardSla: 86.0 },
                { period: "Q4", fulfillment: 99.7, standardSla: 86.4 }
              ],
              series: [
                { dataKey: "fulfillment", name: "Yonas Service Delivery (%)", color: "#00F0FF", fillOpacity: 0.45, unit: "%" },
                { dataKey: "standardSla", name: "Standard Commercial Baseline (%)", color: "#64748B", fillOpacity: 0.15, unit: "%" }
              ],
              yAxisUnit: "%",
              yAxisDomain: [75, 100]
            },
            {
              id: "client-retention",
              keyLabel: "Key Metric 02",
              title: "Multi-Year Client Retention Index",
              value: "98.2%",
              unit: "Retained",
              comparisonText: "Unbroken recurring engagements across corporate divisions",
              description: "Enterprise partners continuously leverage multiple Yonas arms for concurrent scale and capital.",
              icon: ShieldCheck,
              chartType: "bar",
              chartTitle: "Institutional Client Retention & Division Expansion",
              chartSubtitle: "Percentage of clients utilizing 2 or more Yonas subsidiary arms over multi-year periods.",
              chartData: [
                { period: "Yr 1", singleArm: 65, multiArm: 35 },
                { period: "Yr 2", singleArm: 42, multiArm: 58 },
                { period: "Yr 3", singleArm: 26, multiArm: 74 },
                { period: "Yr 4", singleArm: 18, multiArm: 82 }
              ],
              series: [
                { dataKey: "multiArm", name: "Multi-Arm Expansion (%)", color: "#10B981", unit: "%" },
                { dataKey: "singleArm", name: "Single-Service Client (%)", color: "#64748B", unit: "%" }
              ],
              yAxisUnit: "%",
              yAxisDomain: [0, 100]
            },
            {
              id: "deployment-velocity",
              keyLabel: "Key Metric 03",
              title: "Placement-to-Deployment Velocity",
              value: "4.1",
              unit: "Days",
              comparisonText: "-72% turnaround from intake to operational deployment",
              description: "Rapid diagnostic assignment and dedicated fiduciary lead onboarding across management, lending, and AI systems.",
              icon: Zap,
              chartType: "line",
              chartTitle: "Average Days from Requirement Intake to Live Placement",
              chartSubtitle: "Execution turnaround from scope confirmation to operative subsidiary onboarding.",
              chartData: [
                { period: "M1", yonasVelocity: 5.2, industryAvg: 14.8 },
                { period: "M2", yonasVelocity: 4.8, industryAvg: 14.6 },
                { period: "M3", yonasVelocity: 4.4, industryAvg: 15.1 },
                { period: "M4", yonasVelocity: 4.1, industryAvg: 14.9 }
              ],
              series: [
                { dataKey: "yonasVelocity", name: "Yonas Placement Velocity (Days)", color: "#E5B842", unit: "d" },
                { dataKey: "industryAvg", name: "Industry Standard Broker Avg (Days)", color: "#64748B", unit: "d" }
              ],
              yAxisUnit: "d",
              yAxisDomain: [0, 18]
            }
          ]}
        />

        {/* Step-by-Step Progress Indicator for Institutional Service Placement */}
        <div className="mt-16 pt-8 border-t border-white/5">
          <StepProgressIndicator 
            sectionId="services-steps-to-get-started"
            badgeText="Subsidiary Engagement Workflow"
            title="Three Steps to Institutional Service Placement"
            subtitle="From initial portfolio diagnosis to enterprise-grade execution across operations, wholesale lending, and predictive intelligence."
            steps={SERVICES_STEPS}
            themeColor="cyan"
            onAction={(stepNum) => onAction?.(SERVICES_STEPS[stepNum - 1]?.title || "Corporate Placements")}
            actionButtonLabel="Initiate Subsidiary Engagement"
          />
        </div>

      </div>
    </section>
  );
}
