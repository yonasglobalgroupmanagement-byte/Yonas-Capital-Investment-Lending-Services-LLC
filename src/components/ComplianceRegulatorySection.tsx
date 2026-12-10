import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  Scale, 
  FileText, 
  Lock, 
  Landmark, 
  Award, 
  CheckCircle2, 
  ChevronRight, 
  Info, 
  ExternalLink, 
  Sparkles, 
  FileCheck,
  LucideIcon,
  X,
  Check,
  Download,
  Loader2
} from "lucide-react";
import { generateCompliancePdf } from "../utils/generateCompliancePdf";

export interface RegulatoryStandardItem {
  id: string;
  shortTitle: string;
  badgeLabel: string;
  codification: string;
  governingStatute: string;
  regulatoryAuthority: string;
  fiduciaryCommitment: string;
  summary: string;
  rules: string[];
  borrowerProtections: string[];
  verificationMetric: {
    label: string;
    value: string;
  };
  icon: LucideIcon;
  externalUri?: string;
}

export interface ComplianceRegulatorySectionProps {
  sectionId?: string;
  badgeText?: string;
  title: string;
  titleHighlight?: string;
  subtitle: string;
  standards: RegulatoryStandardItem[];
  themeColor?: "gold" | "cyan" | "emerald" | "amber";
  legalNotice?: string;
}

export default function ComplianceRegulatorySection({
  sectionId = "compliance-regulatory",
  badgeText = "Statutory Governance & Consumer Protection",
  title,
  titleHighlight,
  subtitle,
  standards,
  themeColor = "gold",
  legalNotice
}: ComplianceRegulatorySectionProps) {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [filterTab, setFilterTab] = useState<"all" | "mandates" | "protections">("all");
  const [activeModalStandard, setActiveModalStandard] = useState<RegulatoryStandardItem | null>(null);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [downloadNotice, setDownloadNotice] = useState<{ id: string; fileName: string; timestamp: string } | null>(null);

  const handleDownloadReport = () => {
    setIsDownloading(true);
    setTimeout(() => {
      const res = generateCompliancePdf({
        divisionTitle: title,
        standards: standards.map(s => ({
          title: s.shortTitle,
          statute: s.governingStatute,
          codification: s.codification,
          status: s.badgeLabel,
          commitment: s.fiduciaryCommitment
        }))
      });
      setIsDownloading(false);
      setDownloadNotice({
        id: res.auditId,
        fileName: res.fileName,
        timestamp: res.timestamp
      });
      setTimeout(() => setDownloadNotice(null), 5500);
    }, 700);
  };

  if (!standards || standards.length === 0) {
    return null;
  }

  const activeStandard = standards[selectedIdx] || standards[0];
  const ActiveIcon = activeStandard.icon || ShieldCheck;

  const themeStyles = {
    gold: {
      badgeBg: "gold-glass-chip text-gold-300 border-gold-400/40",
      accentText: "text-gold-300",
      borderActive: "ring-2 ring-gold-400/80 shadow-[0_0_35px_rgba(217,163,60,0.25)] border-gold-400",
      buttonBg: "bg-gradient-to-r from-gold-500 to-amber-500 text-navy-950",
      iconColor: "text-gold-300",
      glowRing: "border-gold-400/70"
    },
    cyan: {
      badgeBg: "bg-cyan-500/10 text-cyan-300 border-cyan-400/40",
      accentText: "text-cyan-300",
      borderActive: "ring-2 ring-cyan-400/80 shadow-[0_0_35px_rgba(0,240,255,0.25)] border-cyan-400",
      buttonBg: "bg-gradient-to-r from-cyan-400 to-sky-500 text-navy-950",
      iconColor: "text-cyan-300",
      glowRing: "border-cyan-400/70"
    },
    emerald: {
      badgeBg: "bg-emerald-500/10 text-emerald-300 border-emerald-400/40",
      accentText: "text-emerald-300",
      borderActive: "ring-2 ring-emerald-400/80 shadow-[0_0_35px_rgba(16,185,129,0.25)] border-emerald-400",
      buttonBg: "bg-gradient-to-r from-emerald-400 to-teal-500 text-navy-950",
      iconColor: "text-emerald-300",
      glowRing: "border-emerald-400/70"
    },
    amber: {
      badgeBg: "bg-amber-500/10 text-amber-300 border-amber-400/40",
      accentText: "text-amber-300",
      borderActive: "ring-2 ring-amber-400/80 shadow-[0_0_35px_rgba(245,158,11,0.25)] border-amber-400",
      buttonBg: "bg-gradient-to-r from-amber-400 to-orange-500 text-navy-950",
      iconColor: "text-amber-300",
      glowRing: "border-amber-400/70"
    }
  }[themeColor];

  return (
    <div id={sectionId} className="my-16">
      <div className="rounded-3xl bg-gradient-to-b from-[#091124] via-[#050B17] to-[#02050D] border-2 border-gold-400/35 p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden space-y-10">
        
        {/* Ambient Lighting Accents */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(226,205,149,0.04)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-6 border-b border-white/10 pb-8 relative z-10">
          <div className="space-y-3 max-w-3xl flex flex-col items-center text-center">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <div className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-widest font-semibold ${themeStyles.badgeBg}`}>
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{badgeText}</span>
              </div>

              {/* Real-Time Compliance Monitoring Active Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-mono font-semibold shadow-[0_0_15px_rgba(16,185,129,0.25)] compliance-verified-chip">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 compliance-beacon-pulse"></span>
                </span>
                <span className="tracking-wider uppercase text-[11px] font-bold">VERIFIED</span>
                <span className="text-gray-300 text-[10px] hidden sm:inline">• Real-Time Compliance Monitoring Active</span>
              </div>
            </div>
            
            <h2 className="text-2xl sm:text-4xl font-serif text-white leading-tight text-center">
              {title} {titleHighlight && (
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-amber-200 to-gold-400">
                  <br />{titleHighlight}
                </span>
              )}
            </h2>

            <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed text-center max-w-2xl mx-auto">
              {subtitle}
            </p>
          </div>

          {/* Action Bar: Download Compliance Report Button & Filter Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleDownloadReport}
              disabled={isDownloading}
              className="px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer gold-glass-chip hover:border-gold-400 text-gold-300 hover:text-white shadow-lg hover:shadow-gold-500/20 active:scale-95 disabled:opacity-50 interactive-btn-glow"
              title="Download simulated PDF of current compliance audit verification"
            >
              {isDownloading ? (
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

            {/* Filter Switcher */}
            <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-black/60 border border-white/10 shrink-0">
              <button
                type="button"
                onClick={() => setFilterTab("all")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  filterTab === "all"
                    ? `${themeStyles.buttonBg} font-bold shadow-md shadow-gold-500/20`
                    : "text-gray-400 hover:text-white"
                }`}
              >
                All {standards.length} Standards
              </button>
              <button
                type="button"
                onClick={() => setFilterTab("mandates")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  filterTab === "mandates"
                    ? `${themeStyles.buttonBg} font-bold shadow-md shadow-gold-500/20`
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Statutory Mandates
              </button>
              <button
                type="button"
                onClick={() => setFilterTab("protections")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  filterTab === "protections"
                    ? `${themeStyles.buttonBg} font-bold shadow-md shadow-gold-500/20`
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Client Protections
              </button>
            </div>
          </div>
        </div>

        {/* Visual Badge Cards Grid with Gold-Trimmed Glass-Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 relative z-10">
          {standards.map((standard, idx) => {
            const Icon = standard.icon;
            const isSelected = selectedIdx === idx;

            return (
              <div
                key={standard.id}
                onClick={() => setSelectedIdx(idx)}
                className={`gold-glass-panel rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between group cursor-pointer transition-all duration-300 step-shimmer-card step-card-hover-feedback interactive-card-hover ${
                  isSelected ? `${themeStyles.borderActive} is-step-active` : "hover:border-gold-400/60"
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
                        {standard.badgeLabel}
                      </span>
                    </div>
                  </div>

                  {/* Badge Title & Statute Code */}
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono font-semibold tracking-wider text-gold-400/80 uppercase">
                      {standard.governingStatute}
                    </div>
                    <h3 className="text-xl font-serif text-white font-bold group-hover:text-gold-200 transition-colors">
                      {standard.shortTitle}
                    </h3>
                    <div className="text-[11px] font-mono text-gray-400 line-clamp-1">
                      {standard.codification}
                    </div>
                  </div>

                  {/* Fiduciary Commitment Callout */}
                  <div className="p-3 rounded-xl bg-black/40 border border-gold-400/20 text-xs text-gold-100/90 leading-relaxed font-sans italic border-l-2 border-l-gold-400">
                    "{standard.fiduciaryCommitment}"
                  </div>

                  {/* Dynamic Tab-based Content */}
                  <div className="space-y-2 pt-1">
                    {filterTab === "all" && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400 block font-semibold">
                          Statutory Mandate Highlights
                        </span>
                        {standard.rules.slice(0, 2).map((rule, rIdx) => (
                          <div key={rIdx} className="flex items-start gap-2 text-xs text-gray-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span className="line-clamp-2">{rule}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {filterTab === "mandates" && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-gold-400 block font-semibold">
                          Mandated Rules & Protocols
                        </span>
                        {standard.rules.map((rule, rIdx) => (
                          <div key={rIdx} className="text-xs text-gray-300 flex items-start gap-1.5">
                            <span className="text-gold-400 font-bold">•</span>
                            <span className="line-clamp-2">{rule}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {filterTab === "protections" && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 block font-semibold">
                          Client Rights & Safeguards
                        </span>
                        {standard.borrowerProtections.map((p, pIdx) => (
                          <div key={pIdx} className="text-xs text-gray-300 flex items-start gap-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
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
                    <span className="text-gray-400 text-[11px]">{standard.verificationMetric.label}:</span>
                    <span className="text-gold-300 font-bold">{standard.verificationMetric.value}</span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedIdx(idx);
                      setActiveModalStandard(standard);
                    }}
                    className={`w-full py-2 px-3 rounded-lg text-xs font-mono transition-all flex items-center justify-center gap-1.5 cursor-pointer interactive-btn-glow ${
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
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStandard.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="p-6 sm:p-8 rounded-2xl bg-black/60 border-2 border-gold-400/40 relative overflow-hidden shadow-2xl relative z-10 space-y-6"
          >
            {/* Console Header */}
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
                      {activeStandard.badgeLabel}
                    </span>
                    <span className="text-gray-500">•</span>
                    <span className="text-xs font-mono text-gray-400">
                      {activeStandard.regulatoryAuthority}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-serif text-white font-medium mt-1">
                    {activeStandard.shortTitle}
                  </h3>
                  <p className="text-xs font-mono text-gold-400 mt-0.5">
                    {activeStandard.codification} ({activeStandard.governingStatute})
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadReport}
                  disabled={isDownloading}
                  className="px-3.5 py-2.5 rounded-lg bg-black/60 hover:bg-black/90 border border-gold-400/40 text-gold-300 hover:text-white font-mono text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50 interactive-btn-glow"
                  title="Download full statutory compliance report PDF"
                >
                  {isDownloading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                  ) : (
                    <Download className="w-4 h-4 text-gold-400" />
                  )}
                  <span>Download Audit PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveModalStandard(activeStandard)}
                  className="px-4 py-2.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold font-mono text-xs transition-all shadow-md shadow-gold-500/20 flex items-center gap-2 cursor-pointer interactive-btn-glow"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Full Statute Briefing</span>
                </button>
              </div>
            </div>

            {/* Console Body: Dual Grid Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Column: Summary & Mandates */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-mono uppercase text-gold-400 tracking-wider font-semibold mb-2">
                    Regulatory Purpose & Architecture
                  </h4>
                  <p className="text-xs text-gray-300 leading-relaxed font-light">
                    {activeStandard.summary}
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-mono uppercase text-white tracking-wider font-semibold">
                    Core Operational Mandates:
                  </h4>
                  <div className="space-y-2">
                    {activeStandard.rules.map((rule, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-white/[0.03] border border-white/5 flex items-start gap-3 text-xs text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                        <span>{rule}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Fiduciary Safeguards & Rights */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-gradient-to-br from-gold-500/10 to-transparent border border-gold-400/30 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-gold-300 font-semibold uppercase">
                    <Scale className="w-4 h-4 text-gold-400" />
                    <span>Fiduciary Standard Declaration</span>
                  </div>
                  <p className="text-xs text-gold-100 font-sans italic leading-relaxed">
                    "{activeStandard.fiduciaryCommitment}"
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase text-emerald-400 tracking-wider font-semibold">
                    Guaranteed Client Rights & Safeguards:
                  </h4>
                  <div className="space-y-2">
                    {activeStandard.borrowerProtections.map((p, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-400/20 flex items-start gap-3 text-xs text-gray-200">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Trust Bar */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-gray-400">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 compliance-beacon-pulse"></span>
                </div>
                <span>Supervisory Oversight: {activeStandard.regulatoryAuthority}</span>
                <span className="text-emerald-300 font-semibold px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-[10px] hidden sm:inline compliance-verified-chip">
                  Real-Time Compliance Monitoring Active
                </span>
              </div>
              <div className="text-gold-300">
                Audited Fiduciary Assurance Protocol
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Global Compliance & Trust Disclaimer */}
        {legalNotice && (
          <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-center text-xs text-gray-400 font-light leading-relaxed">
            {legalNotice}
          </div>
        )}

      </div>

      {/* Modal Dialog for Full Statute Inspection */}
      <AnimatePresence>
        {activeModalStandard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="max-w-2xl w-full rounded-2xl bg-[#060B18] border-2 border-gold-400/60 p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Close Button */}
              <button
                type="button"
                onClick={() => setActiveModalStandard(null)}
                className="absolute top-5 right-5 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="space-y-2 pr-8">
                <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold block">
                  {activeModalStandard.governingStatute} // Legal Architecture
                </span>
                <h3 className="text-2xl font-serif text-white font-bold">
                  {activeModalStandard.shortTitle}
                </h3>
                <p className="text-xs font-mono text-gray-400">
                  {activeModalStandard.codification} • Regulated by {activeModalStandard.regulatoryAuthority}
                </p>
              </div>

              {/* Modal Content */}
              <div className="space-y-4 text-xs text-gray-300 leading-relaxed font-light">
                <div className="p-4 rounded-xl bg-gold-500/10 border border-gold-400/30 text-gold-100 font-sans italic">
                  "{activeModalStandard.fiduciaryCommitment}"
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono uppercase text-white font-bold tracking-wider">
                    Detailed Statutory Overview:
                  </h4>
                  <p>{activeModalStandard.summary}</p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono uppercase text-gold-400 font-bold tracking-wider">
                    Core Mandated Protocols:
                  </h4>
                  <ul className="space-y-1.5 list-disc pl-5">
                    {activeModalStandard.rules.map((r, idx) => (
                      <li key={idx}>{r}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono uppercase text-emerald-400 font-bold tracking-wider">
                    Client Guaranteed Protections:
                  </h4>
                  <ul className="space-y-1.5 list-disc pl-5">
                    {activeModalStandard.borrowerProtections.map((p, idx) => (
                      <li key={idx}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[11px] font-mono text-gray-300">
                  <div className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 compliance-beacon-pulse"></span>
                  </div>
                  <span>Status: <strong className="text-emerald-300">Verified Compliance Audited</strong> (Real-Time Monitoring Active)</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadReport}
                    disabled={isDownloading}
                    className="px-4 py-2 rounded-lg bg-black/60 hover:bg-black/90 border border-gold-400/40 text-gold-300 hover:text-white font-mono text-xs transition-all shadow-md flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isDownloading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-gold-400" />
                    ) : (
                      <Download className="w-3.5 h-3.5 text-gold-400" />
                    )}
                    <span>Download Report (PDF)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveModalStandard(null)}
                    className="px-5 py-2 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold font-mono text-xs transition-colors cursor-pointer"
                  >
                    Close Inspection
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Download Notification Toast */}
      <AnimatePresence>
        {downloadNotice && (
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
                {downloadNotice.fileName}
              </p>
              <div className="flex items-center gap-2 text-[10px] font-mono text-gold-400">
                <span>Audit: {downloadNotice.id}</span>
                <span>•</span>
                <span>{downloadNotice.timestamp}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDownloadNotice(null)}
              className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 ml-auto cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
