import { useState } from "react";
import { SUBSIDIARIES } from "../data";
import { Subsidiary } from "../types";
import { Briefcase, TrendingUp, Coins, ShieldCheck, Cpu, ChevronRight, Check, Layers, FileCheck, Landmark, Scale } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import StepProgressIndicator, { StepItem } from "./StepProgressIndicator";
import SuccessMetricsSection, { SuccessMetricKPI } from "./SuccessMetricsSection";
import ComplianceRegulatorySection, { RegulatoryStandardItem } from "./ComplianceRegulatorySection";

// Icon Registry Map based on subsidiary keys
const ICON_MAP: Record<string, any> = {
  Briefcase: Briefcase,
  TrendingUp: TrendingUp,
  Coins: Coins,
  ShieldCheck: ShieldCheck,
  Cpu: Cpu,
};

export default function UmbrellaChart() {
  const [selectedId, setSelectedId] = useState<string>("management");
  const selectedSubsidiary = SUBSIDIARIES.find((sub) => sub.id === selectedId) || SUBSIDIARIES[0];

  // Three Steps to Corporate Holding Integration
  const HOLDING_STEPS: StepItem[] = [
    {
      step: 1,
      phase: "Architecture & Bylaws Audit",
      title: "Entity Structure Assessment & Governance Diagnostic",
      description: "Analyze current corporate holdings, operating agreements, and jurisdictional exposure to establish an ironclad parent-subsidiary governance matrix.",
      timeline: "Days 1 - 5",
      completionPercentage: 35,
      statusBadge: "Phase 1: Legal Assessment",
      clarityInsight: "Identifies liability leaks across operational entities and structures parent-level equity protections.",
      deliverables: [
        "Corporate charter and operating agreement audit",
        "Jurisdictional liability exposure risk map",
        "Parent-subsidiary governance roadmap"
      ],
      icon: FileCheck
    },
    {
      step: 2,
      phase: "Ringfenced Capital Allocation",
      title: "Risk-Separation & Intercompany Architecture",
      description: "Partition assets, liabilities, and intellectual capital into sovereign cells, insulating each operating branch from cross-contamination.",
      timeline: "Days 6 - 14",
      completionPercentage: 70,
      statusBadge: "Phase 2: Risk Ringfencing",
      clarityInsight: "Establishes independent banking protocols and prevents creditors of one operating unit from piercing parent reserves.",
      deliverables: [
        "Sovereign capital isolation agreements",
        "Dedicated subsidiary treasury accounts",
        "Intercompany service level agreements (SLAs)"
      ],
      icon: Layers
    },
    {
      step: 3,
      phase: "Sovereign Holding Execution",
      title: "Unified Holding Execution & Board Governance",
      description: "Deploy consolidated executive oversight, unified reporting pipelines, and dynamic capital reinvestment frameworks across all subsidiaries.",
      timeline: "Days 15 - 21",
      completionPercentage: 100,
      statusBadge: "Phase 3: Active Stewardship",
      clarityInsight: "Enables seamless multi-arm growth with real-time operational oversight and board-level risk controls.",
      deliverables: [
        "Consolidated holding board dashboard",
        "Multi-arm capital allocation protocols",
        "Continuous regulatory compliance monitoring"
      ],
      icon: Landmark
    }
  ];

  return (
    <section id="structure" className="py-24 relative overflow-hidden bg-navy-950/40">
      
      {/* Background visual accents */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gold-500/10 to-transparent" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-5 w-48 h-48 bg-gold-400/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] font-mono tracking-[0.3em] text-gold-400 uppercase font-semibold">
            Corporate Architecture
          </span>
          <h2 className="font-display font-medium text-3xl sm:text-4xl text-white mt-2 mb-4">
            Unified Holding Grid
          </h2>
          <p className="text-sm text-gray-400 font-light leading-relaxed">
            Yonas Global Group LLC operates as an umbrella strategic wrapper. Explore how our five corporate vehicles align to safeguard enterprise capital, operations, and intelligence assets globally.
          </p>
        </div>

        {/* --- ORG CHART MAP (SVG CONNECTIONS) --- */}
        <div className="relative mb-16 hidden md:block">
          
          {/* 1. Parent Node */}
          <div className="flex justify-center mb-16">
            <div className="relative z-10 p-[1px] rounded bg-gradient-to-r from-gold-500/60 via-gold-300 to-gold-500/60 shadow-2xl">
              <div className="bg-[#040711] px-10 py-5 rounded text-center max-w-[340px]">
                <span className="text-[9px] font-mono text-gold-400 tracking-widest uppercase block mb-1 font-semibold">
                  Parent / Umbrella Entity
                </span>
                <h3 className="font-display font-bold text-lg text-white tracking-widest">
                  YONAS GLOBAL GROUP LLC
                </h3>
                <p className="text-[10px] text-gray-400 font-light mt-1 max-w-[280px]">
                  Strategic Oversight, Structure, Capital planning, Management Systems, Board Control.
                </p>
              </div>
            </div>
          </div>

          {/* 2. SVG Anchored Cable Lines */}
          <div className="absolute left-0 top-[110px] w-full h-[60px] pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 1000 60" fill="none" preserveAspectRatio="none">
              {/* Central vertical line from parent */}
              <path d="M 500 0 L 500 25" stroke="rgba(191, 156, 78, 0.45)" strokeWidth="2" />
              
              {/* Horizontal bridge crossing to outer nodes */}
              <path d="M 100 25 L 900 25" stroke="rgba(191, 156, 78, 0.3)" strokeWidth="1.5" />
              
              {/* Individual lines branching downwards to 5 terminals */}
              {/* x coordinates for 5 children = 100, 300, 500, 700, 900 */}
              <path d="M 100 25 L 100 60" stroke="rgba(191, 156, 78, 0.45)" strokeWidth="1.5" />
              <path d="M 300 25 L 300 60" stroke="rgba(191, 156, 78, 0.45)" strokeWidth="1.5" />
              <path d="M 500 25 L 500 60" stroke="rgba(191, 156, 78, 0.45)" strokeWidth="1.5" strokeDasharray="3,3" />
              <path d="M 700 25 L 700 60" stroke="rgba(191, 156, 78, 0.45)" strokeWidth="1.5" />
              <path d="M 900 25 L 900 60" stroke="rgba(191, 156, 78, 0.45)" strokeWidth="1.5" />
              
              {/* Animated glowing pulses indicating data flow */}
              <circle cx="500" cy="15" r="3" fill="#00F0FF">
                <animate attributeName="cy" values="0;25" dur="1.5s" repeatCount="indefinite" />
              </circle>
            </svg>
          </div>

          {/* 3. Subsidiary Child Terminal Row */}
          <div className="grid grid-cols-5 gap-4 relative z-10 pt-6">
            {SUBSIDIARIES.map((sub, idx) => {
              const Icon = ICON_MAP[sub.iconName] || Briefcase;
              const isSelected = sub.id === selectedId;
              
              return (
                <button
                  key={sub.id}
                  onClick={() => setSelectedId(sub.id)}
                  className={`relative p-4 rounded text-left transition-all group border cursor-pointer interactive-card-hover interactive-beam ${
                    isSelected
                      ? "bg-navy-900 border-gold-400 shadow-lg shadow-gold-900/30 ring-1 ring-gold-400/40"
                      : "bg-[#060B1A]/85 border-white/5 hover:border-gold-400/40 hover:bg-[#0A122E]"
                  }`}
                >
                  <div className={`w-8 h-8 rounded mb-3 flex items-center justify-center transition-all ${
                    isSelected ? "bg-gold-550 text-navy-950 shadow-md" : "bg-white/5 text-gold-400 group-hover:text-gold-200 group-hover:bg-gold-400/10"
                  }`}>
                    <Icon className="w-4 h-4 interactive-icon-bounce transition-transform" />
                  </div>
                  
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-semibold block group-hover:text-gold-300 transition-colors">
                    DIVISION 0{idx + 1}
                  </span>
                  <h4 className="font-display font-bold text-xs text-white mt-1 group-hover:text-gold-200 transition-colors line-clamp-2">
                    {sub.name}
                  </h4>
                  
                  <div className="w-full h-[2px] bg-transparent absolute bottom-0 left-0 overflow-hidden rounded-b">
                    <div className={`h-full bg-gradient-to-r from-gold-400 to-electric-blue transition-all ${
                      isSelected ? "w-full" : "w-0 group-hover:w-full"
                    }`} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* --- MOBILE STACK VIEW (REPLACES CHART ON LACK OF WIDTH) --- */}
        <div className="block md:hidden space-y-4 mb-12">
          {/* Mobile Parent Representation */}
          <div className="p-4 rounded border border-gold-400 bg-navy-900 text-center mb-6">
            <span className="text-[8px] font-mono text-gold-400 tracking-wider block">PARENT STRATEGIC HOLDING</span>
            <h3 className="font-display font-extrabold text-[#ffffff] text-lg uppercase">
              Yonas Global Group LLC
            </h3>
          </div>

          {/* Mobile Children Select Terminals */}
          <div className="grid grid-cols-2 gap-2">
            {SUBSIDIARIES.map((sub, idx) => (
              <button
                key={sub.id}
                onClick={() => setSelectedId(sub.id)}
                className={`p-3 rounded text-left text-xs font-semibold flex items-center gap-2 border ${
                  sub.id === selectedId
                    ? "bg-navy-900 border-gold-500 text-gold-200"
                    : "bg-[#060B1A]/90 border-white/5 text-gray-400"
                }`}
              >
                <span className="w-4 h-4 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[8px] text-gray-300">
                  {idx + 1}
                </span>
                <span className="truncate">{sub.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* --- EXPANDED INTERACTIVE SUBSIDIARY CARDS GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2 border-t border-white/5 min-h-[380px]">
          
          {/* Interactive Profile Deck Panel */}
          <div className="lg:col-span-4 flex flex-col justify-between p-6 rounded-lg bg-gradient-to-br from-[#0a1127] to-[#040711] border border-white/5 overflow-hidden relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedId}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col justify-between h-full w-full"
              >
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
                    <span className="text-[9px] font-mono tracking-widest text-gold-400 uppercase font-semibold">
                      Subsidiary Analysis Deck
                    </span>
                  </div>
                  
                  <h3 className="font-display font-semibold text-2xl text-white tracking-tight mb-4">
                    {selectedSubsidiary.name}
                  </h3>
                  
                  <p className="text-sm text-gray-300 font-light leading-relaxed mb-6">
                    {selectedSubsidiary.description}
                  </p>
                </div>

                <div className="bg-[#050A19]/80 border border-white/5 p-4 rounded text-xs text-gray-400 space-y-1">
                  <span className="text-[9px] font-mono text-gold-400 tracking-widest uppercase block font-semibold">
                    Parent Scope Oversight
                  </span>
                  <p>Strategic governance and fiduciary oversight provided by <strong className="text-white font-medium">Yonas Global Group LLC</strong>.</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Core Focus Bullet Deck */}
          <div className="lg:col-span-8 p-6 rounded-lg bg-gradient-to-br from-[#0a1127] to-[#040711] border border-[#BF9C4E]/15 shadow-xl relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedId}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col justify-between h-full w-full"
              >
                <div>
                  <span className="text-[10px] font-mono text-gray-400 tracking-widest uppercase block mb-4">
                    Strategic Focus Areas
                  </span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedSubsidiary.focus.map((point, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05, duration: 0.2 }}
                        className="flex items-start gap-3 p-3.5 rounded-lg bg-[#060B1A]/80 border border-white/[0.04] hover:border-gold-500/40 hover:bg-[#080f24] transition-all group cursor-default interactive-card-hover"
                      >
                        <div className="w-5 h-5 rounded bg-gold-500/10 text-gold-400 flex items-center justify-center mt-0.5 group-hover:bg-gold-550 group-hover:text-navy-950 transition-colors shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <h5 className="font-semibold text-sm text-white tracking-wide group-hover:text-gold-200 transition-colors">
                            {point}
                          </h5>
                          <p className="text-xs text-gray-400 mt-1 font-light leading-normal">
                            Overseen by Yonas Global parameters, maintaining sovereign compliance protocols.
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Simulated Division Code tag */}
                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500">
                  <span>ESTB: CO-REGISTRATION-LA-2026</span>
                  <span className="text-gold-400/80">Active / Regulated Agency</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ========================================================= */}
        {/* SUCCESS METRICS: UMBRELLA HOLDING & CAPITAL ARCHITECTURE */}
        {/* ========================================================= */}
        <SuccessMetricsSection 
          sectionId="umbrella-success-metrics"
          divisionBadge="Yonas Global Group LLC • Holding Governance Ledger"
          title="Corporate Architecture & Holding Success Metrics"
          subtitle="Empirical proof of 97.6% intercompany capital efficiency, absolute corporate veil risk ringfencing, and +38.4% consolidated asset expansion across all five operating subsidiaries."
          themeColor="gold"
          actionButtonLabel="Audit Holding Architecture"
          kpis={[
            {
              id: "capital-velocity",
              keyLabel: "Key Metric 01",
              title: "Intercompany Capital Velocity",
              value: "97.6%",
              unit: "Efficiency",
              comparisonText: "+34.5% vs fragmented multi-entity holding models",
              description: "Frictionless liquidity circulation across operations, lending balance sheets, and corporate reserves without tax drag.",
              icon: Coins,
              chartType: "area",
              chartTitle: "Holding Treasury Velocity & Capital Allocation Ratio",
              chartSubtitle: "Efficiency of capital distribution between parent umbrella and active subsidiaries.",
              chartData: [
                { period: "Q1", holdingVelocity: 94.2, industryAvg: 68.5 },
                { period: "Q2", holdingVelocity: 95.8, industryAvg: 69.2 },
                { period: "Q3", holdingVelocity: 96.9, industryAvg: 70.4 },
                { period: "Q4", holdingVelocity: 97.6, industryAvg: 71.1 }
              ],
              series: [
                { dataKey: "holdingVelocity", name: "Yonas Holding Grid (%)", color: "#E5B842", fillOpacity: 0.45, unit: "%" },
                { dataKey: "industryAvg", name: "Traditional Conglomerate Avg (%)", color: "#64748B", fillOpacity: 0.15, unit: "%" }
              ],
              yAxisUnit: "%",
              yAxisDomain: [60, 100]
            },
            {
              id: "risk-insulation",
              keyLabel: "Key Metric 02",
              title: "Cross-Entity Risk Insulation",
              value: "100%",
              unit: "Contained",
              comparisonText: "Zero liability cross-piercing across all active subsidiaries",
              description: "Rigid corporate veil enforcement, dedicated EINs, sovereign bank allocations, and distinct board minutes.",
              icon: ShieldCheck,
              chartType: "bar",
              chartTitle: "Parent-Subsidiary Risk Fencing Integrity Index",
              chartSubtitle: "Audited corporate veil defense strength across operational jurisdictions.",
              chartData: [
                { period: "Arm 1", insulationScore: 100, target: 95 },
                { period: "Arm 2", insulationScore: 100, target: 95 },
                { period: "Arm 3", insulationScore: 100, target: 95 },
                { period: "Arm 4", insulationScore: 100, target: 95 },
                { period: "Arm 5", insulationScore: 100, target: 95 }
              ],
              series: [
                { dataKey: "insulationScore", name: "Yonas Fencing Score (%)", color: "#10B981", unit: "%" },
                { dataKey: "target", name: "Regulatory Compliance Target (%)", color: "#64748B", unit: "%" }
              ],
              yAxisUnit: "%",
              yAxisDomain: [80, 105]
            },
            {
              id: "asset-expansion",
              keyLabel: "Key Metric 03",
              title: "Consolidated Asset Growth",
              value: "+38.4%",
              unit: "YoY",
              comparisonText: "Compounded portfolio asset growth across all 5 arms",
              description: "Synergistic cross-pollination between dealership revenue, private lending yields, and digital AI intelligence.",
              icon: TrendingUp,
              chartType: "line",
              chartTitle: "Consolidated Holding Asset Expansion Run-Rate",
              chartSubtitle: "Year-over-year asset capitalization across unified corporate branches.",
              chartData: [
                { period: "2022", assetGrowthIndex: 100, benchmark: 100 },
                { period: "2023", assetGrowthIndex: 114, benchmark: 104 },
                { period: "2024", assetGrowthIndex: 126, benchmark: 108 },
                { period: "2025", assetGrowthIndex: 138.4, benchmark: 112 }
              ],
              series: [
                { dataKey: "assetGrowthIndex", name: "Yonas Holding Index", color: "#00F0FF", unit: "pts" },
                { dataKey: "benchmark", name: "Commercial Industry Benchmark", color: "#64748B", unit: "pts" }
              ],
              yAxisUnit: "pts",
              yAxisDomain: [90, 150]
            }
          ]}
        />

        {/* Step-by-Step Progress Indicator for Corporate Holding Integration */}
        <StepProgressIndicator 
          sectionId="umbrella-steps-to-get-started"
          badgeText="Corporate Holding Architecture"
          title="Three Steps to Corporate Holding Integration"
          subtitle="Explore the institutional alignment roadmap used by Yonas Global Group LLC to structure, insulate, and synchronize high-value enterprise subsidiaries."
          steps={HOLDING_STEPS}
          themeColor="gold"
          actionButtonLabel="Explore Holding Structure"
        />

        {/* ========================================================= */}
        {/* COMPLIANCE & REGULATORY SECTION: UMBRELLA HOLDING GOVERNANCE */}
        {/* ========================================================= */}
        <ComplianceRegulatorySection 
          sectionId="umbrella-compliance-regulatory"
          badgeText="Umbrella Statutory Architecture & Governance"
          title="Compliance & Regulatory Standards:"
          titleHighlight="Multi-Arm Fencing, Fiduciary Care & Good Standing"
          subtitle="Yonas Global Group LLC maintains strict separation of sovereign balance sheets, independent corporate governance records, and active state registrations across all operating subsidiaries."
          themeColor="gold"
          legalNotice="All corporate entities under Yonas Global Group LLC are separately chartered, capital-fenced, and compliant with Delaware Title 6, federal regulatory bodies, and state jurisdictional requirements. Board stewardship guarantees zero cross-entity contagion."
          standards={[
            {
              id: "holding-fencing",
              shortTitle: "Statutory Holding Doctrine",
              badgeLabel: "Sovereign Holding Doctrine",
              codification: "Delaware DGCL § 271 / LLC Act",
              governingStatute: "Uniform Parent-Subsidiary Governance Act",
              regulatoryAuthority: "Delaware Secretary of State & Chancery",
              fiduciaryCommitment: "Guarantees complete legal firewall partitioning between parent strategic holding and subsidiary operating balance sheets.",
              summary: "Ensures independent capitalization, distinct tax treatment, and isolated liability vectors for all five corporate arms, completely shielding the parent umbrella from operating liabilities.",
              rules: [
                "Independent board oversight and documented intercompany service agreements",
                "Strict capital partitioning preventing cross-subsidiary debt commingling",
                "Dedicated banking authorizations and sovereign asset ledger registries"
              ],
              borrowerProtections: [
                "Total protection of investor holding equity from subsidiary operational claims",
                "Bankruptcy-remote SPV structuring for institutional capital placement",
                "Clear statutory fiduciary governance protecting minority and equity partners"
              ],
              verificationMetric: { label: "Firewall Integrity", value: "100% Partitioned" },
              icon: Landmark
            },
            {
              id: "fiduciary-duty",
              shortTitle: "Fiduciary Loyalty & Care",
              badgeLabel: "Institutional Fiduciary Duty",
              codification: "Delaware Corporate Law / Revlon Standards",
              governingStatute: "Corporate Governance & Fiduciary Standards",
              regulatoryAuthority: "U.S. Corporate Chancery & Appellate Courts",
              fiduciaryCommitment: "Upholds undivided duty of loyalty, care, and good faith across all board decisions and capital reinvestment allocations.",
              summary: "Enforces institutional governance where corporate officers and managing directors act strictly in the highest financial interest of stakeholders and partners.",
              rules: [
                "Annual formal conflict-of-interest disclosures and recusal procedures",
                "Independent fairness opinions for substantial asset transactions",
                "Transparent shareholder reporting and quarterly corporate resolutions"
              ],
              borrowerProtections: [
                "Elimination of self-dealing or undisclosed intercompany profit siphoning",
                "Strict legal recourse and transparent accounting documentation",
                "Third-party audited financial records provided to accredited participants"
              ],
              verificationMetric: { label: "Fiduciary Score", value: "Impeccable Audit" },
              icon: Scale
            },
            {
              id: "good-standing",
              shortTitle: "Multi-State Good Standing",
              badgeLabel: "State & Federal Standing",
              codification: "26 U.S.C. Subchapter K / State Tax Codes",
              governingStatute: "Internal Revenue Code (IRC) & Compact",
              regulatoryAuthority: "IRS & State Tax Commissions",
              fiduciaryCommitment: "Maintains pristine multi-state active standing, valid certificates of good standing, and lawful pass-through tax efficiency.",
              summary: "Maintains active registrations, registered agents, and formal tax filings across all operational jurisdictions, ensuring enforceable legal contracts in all 50 states.",
              rules: [
                "Continuous monitoring of annual franchise tax and entity annual reports",
                "Formal multi-state nexus and revenue apportionment accounting",
                "Instant certificate of good standing issuance for institutional financing"
              ],
              borrowerProtections: [
                "Guaranteed contract enforceability across all state and federal courts",
                "No disruption of operations due to administrative forfeiture or lapse",
                "Lawful minimization of state corporate tax overlap for enterprise clients"
              ],
              verificationMetric: { label: "Good Standing", value: "Active / Verified" },
              icon: ShieldCheck
            }
          ]}
        />

      </div>
    </section>
  );
}
