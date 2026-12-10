import React, { useState, useId } from "react";
import { 
  Building2, 
  TrendingUp, 
  Cpu, 
  Coins, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles,
  Layers,
  Activity,
  Globe2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface DivisionNode {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  targetId: string;
  metric: string;
  metricLabel: string;
  accent: string;
  glowColor: string;
  dotColor: string;
  icon: typeof Building2;
  angle: number; // degrees for orbital placement
  details: string;
}

const DIVISIONS: DivisionNode[] = [
  {
    id: "management",
    code: "DIV 01",
    name: "Yonas Management Inc.",
    subtitle: "Dealership Systems & Enterprise Logistics",
    targetId: "management-operations",
    metric: "+76% APY",
    metricLabel: "Monthly Dealership Lift",
    accent: "text-emerald-400",
    glowColor: "rgba(16, 185, 129, 0.4)",
    dotColor: "#10B981",
    icon: Building2,
    angle: 300,
    details: "Commercial dealership operations, automated compliance workbooks, and accelerated contract-to-funding velocity."
  },
  {
    id: "enterprise",
    code: "DIV 02",
    name: "Yonas Enterprise LLC",
    subtitle: "Global Real Estate & Holding Structures",
    targetId: "enterprise-operations",
    metric: "$250M+",
    metricLabel: "Transaction Pipeline",
    accent: "text-amber-400",
    glowColor: "rgba(251, 191, 36, 0.4)",
    dotColor: "#F59E0B",
    icon: TrendingUp,
    angle: 18,
    details: "High-yield commercial real estate syndication, asset buffering, and institutional capital underwriting."
  },
  {
    id: "analytica",
    code: "DIV 03",
    name: "YonaAnalytica Inc.",
    subtitle: "Predictive Intelligence & Margin Architecture",
    targetId: "analytica",
    metric: "15-Min",
    metricLabel: "Automated Feed Parity",
    accent: "text-cyan-400",
    glowColor: "rgba(0, 240, 255, 0.4)",
    dotColor: "#00F0FF",
    icon: Cpu,
    angle: 90,
    details: "AI-native margin telemetry, multi-asset news grounding, and balance-sheet risk diagnostics."
  },
  {
    id: "capital",
    code: "DIV 04",
    name: "Yonas Capital Lending",
    subtitle: "Institutional Debt & Mortgage Architecture",
    targetId: "yonas-capital-lending",
    metric: "NMLS #2643979",
    metricLabel: "Licensed Institutional Originator",
    accent: "text-blue-400",
    glowColor: "rgba(59, 130, 246, 0.4)",
    dotColor: "#3B82F6",
    icon: Coins,
    angle: 162,
    details: "Asset-backed credit lines, DSCR term financing, and statutory consumer lending protections."
  },
  {
    id: "brand",
    code: "DIV 05",
    name: "Brand Management Inc.",
    subtitle: "Strategic Narrative & Equity Positioning",
    targetId: "services",
    metric: "Top Tier",
    metricLabel: "Institutional Valuation Framing",
    accent: "text-purple-400",
    glowColor: "rgba(168, 85, 247, 0.4)",
    dotColor: "#A855F7",
    icon: ShieldCheck,
    angle: 234,
    details: "Corporate reputation governance, fiduciary brand posture, and high-trust market equity."
  }
];

export default function SovereignMatrixDeck() {
  const [activeDivisionId, setActiveDivisionId] = useState<string>("management");
  const gradientId = useId();

  const activeDivision = DIVISIONS.find((d) => d.id === activeDivisionId) || DIVISIONS[0];

  const handleScrollTo = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full max-w-[480px] rounded-2xl bg-gradient-to-b from-[#060c1c]/90 via-[#030610]/95 to-[#010308] border border-gold-400/30 p-5 sm:p-6 relative overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(191,156,78,0.12)] backdrop-blur-2xl">
      {/* Dual Laser Top Accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-400 to-transparent shadow-[0_0_15px_rgba(212,175,55,0.9)]" />
      <div className="absolute -top-[1px] left-1/4 right-1/4 h-[1px] bg-cyan-400/70 blur-[1px]" />

      {/* Ambient background glows */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-gold-500/10 rounded-full blur-[60px] pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-cyan-500/10 rounded-full blur-[60px] pointer-events-none" />

      {/* Header Bar */}
      <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-[10px] font-mono tracking-widest text-gold-300 uppercase font-black">
            SOVEREIGN HOLDINGS MATRIX
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[8.5px] font-mono text-cyan-300 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-400/30">
          <Activity className="w-2.5 h-2.5 animate-pulse text-cyan-400" />
          <span>REAL-TIME 14MS</span>
        </div>
      </div>

      {/* Interactive Hub Location Strip */}
      <div className="flex items-center justify-between text-[8px] font-mono text-gray-400 uppercase tracking-widest px-2 py-1.5 rounded-lg bg-white/[0.02] border border-white/5 mb-5 relative z-10 overflow-x-auto scrollbar-none">
        <span className="text-gray-300 hover:text-gold-300 transition-colors">DENVER</span>
        <span className="text-gold-500/60 font-black">◆</span>
        <span className="text-gray-300 hover:text-gold-300 transition-colors">ATLANTA</span>
        <span className="text-gold-500/60 font-black">◆</span>
        <span className="text-gray-300 hover:text-gold-300 transition-colors">LOS ANGELES</span>
        <span className="text-gold-500/60 font-black">◆</span>
        <span className="text-gray-300 hover:text-gold-300 transition-colors">WASHINGTON, D.C.</span>
        <span className="text-gold-500/60 font-black">◆</span>
        <span className="text-gray-300 hover:text-gold-300 transition-colors">ADDIS ABABA</span>
      </div>

      {/* Central Visual: Interactive Constellation & Radar Diagram */}
      <div className="relative w-full aspect-[16/9] flex items-center justify-center mb-5 relative z-10">
        {/* Orbital SVG Radar */}
        <svg className="w-full h-full" viewBox="0 0 400 225">
          <defs>
            <radialGradient id={`${gradientId}-core`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#d4af37" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${gradientId}-beam`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d4af37" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity="0.6" />
            </linearGradient>
          </defs>

          {/* Background Concentric Radar Rings */}
          <circle cx="200" cy="112.5" r="95" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          <circle cx="200" cy="112.5" r="68" fill="none" stroke="rgba(212,175,55,0.08)" strokeDasharray="3 3" strokeWidth="1" />
          <circle cx="200" cy="112.5" r="42" fill="none" stroke="rgba(0,240,255,0.08)" strokeWidth="1" />

          {/* Core Ambient Aura */}
          <circle cx="200" cy="112.5" r="32" fill={`url(#${gradientId}-core)`} />

          {/* Connection Beams to Nodes */}
          {DIVISIONS.map((div, idx) => {
            const rad = (div.angle * Math.PI) / 180;
            const radius = 80;
            const x = 200 + radius * Math.cos(rad);
            const y = 112.5 + radius * Math.sin(rad);
            const isActive = div.id === activeDivisionId;

            return (
              <g key={`beam-${div.id}`}>
                {/* Connecting Line */}
                <line
                  x1="200"
                  y1="112.5"
                  x2={x}
                  y2={y}
                  stroke={isActive ? div.dotColor : "rgba(255,255,255,0.12)"}
                  strokeWidth={isActive ? "1.8" : "1"}
                  strokeDasharray={isActive ? "none" : "2 3"}
                  className="transition-all duration-300"
                />

                {/* Pulsing Particle along active beam */}
                {isActive && (
                  <circle
                    cx={(200 + x) / 2}
                    cy={(112.5 + y) / 2}
                    r="2.5"
                    fill={div.dotColor}
                    className="animate-ping"
                  />
                )}
              </g>
            );
          })}

          {/* Central Sovereign Core Node */}
          <g className="cursor-pointer" onClick={() => handleScrollTo("hero")}>
            <circle cx="200" cy="112.5" r="14" fill="#0b1328" stroke="#d4af37" strokeWidth="2" className="shadow-lg" />
            <circle cx="200" cy="112.5" r="6" fill="#d4af37" className="animate-pulse" />
            <text x="200" y="137" textAnchor="middle" fill="#d4af37" fontSize="8" fontFamily="monospace" fontWeight="bold" letterSpacing="1">
              YGG CORE
            </text>
          </g>

          {/* Satellite Division Nodes */}
          {DIVISIONS.map((div) => {
            const rad = (div.angle * Math.PI) / 180;
            const radius = 80;
            const x = 200 + radius * Math.cos(rad);
            const y = 112.5 + radius * Math.sin(rad);
            const isActive = div.id === activeDivisionId;

            return (
              <g
                key={`node-${div.id}`}
                className="cursor-pointer group"
                onClick={() => setActiveDivisionId(div.id)}
              >
                {/* Outer Glow Ring on Active */}
                {isActive && (
                  <circle
                    cx={x}
                    cy={y}
                    r="15"
                    fill="none"
                    stroke={div.dotColor}
                    strokeWidth="1.5"
                    opacity="0.6"
                    className="animate-pulse"
                  />
                )}

                {/* Node Body */}
                <circle
                  cx={x}
                  cy={y}
                  r="9"
                  fill={isActive ? div.dotColor : "#050b18"}
                  stroke={isActive ? "#ffffff" : "rgba(255,255,255,0.25)"}
                  strokeWidth="1.5"
                  className="transition-all duration-300"
                />

                {/* Node Code Label */}
                <text
                  x={x}
                  y={y + (rad > 0 && rad < Math.PI ? 18 : -12)}
                  textAnchor="middle"
                  fill={isActive ? "#ffffff" : "rgba(255,255,255,0.5)"}
                  fontSize="7.5"
                  fontFamily="monospace"
                  fontWeight={isActive ? "bold" : "normal"}
                  letterSpacing="0.5"
                >
                  {div.code}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Floating Quick Division Selectors at Bottom of Radar */}
        <div className="absolute -bottom-1 left-0 right-0 flex items-center justify-center gap-1.5">
          {DIVISIONS.map((div) => {
            const isActive = div.id === activeDivisionId;
            return (
              <button
                key={`pill-${div.id}`}
                type="button"
                onClick={() => setActiveDivisionId(div.id)}
                className={`px-2 py-0.5 rounded text-[8.5px] font-mono uppercase tracking-wider font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-gold-400 text-navy-950 shadow-md shadow-gold-500/20 scale-105"
                    : "bg-white/[0.04] text-gray-400 hover:text-white hover:bg-white/[0.08] border border-white/5"
                }`}
              >
                {div.code}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Division High-Impact Detail Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeDivision.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="p-3.5 sm:p-4 rounded-xl bg-white/[0.025] border border-white/10 relative overflow-hidden"
        >
          {/* Subtle Top Accent */}
          <div
            className="absolute top-0 left-0 right-0 h-[1.5px]"
            style={{ backgroundColor: activeDivision.dotColor }}
          />

          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="p-2 rounded-lg border text-white shadow-sm"
                style={{
                  backgroundColor: `${activeDivision.dotColor}18`,
                  borderColor: `${activeDivision.dotColor}40`
                }}
              >
                {React.createElement(activeDivision.icon, { className: "w-4 h-4" })}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[8.5px] font-mono uppercase font-black tracking-widest text-gold-400">
                    {activeDivision.code}
                  </span>
                  <span className="text-gray-500 text-xs">•</span>
                  <span className="text-[8.5px] font-mono uppercase text-gray-400 tracking-wider">
                    SOVEREIGN ARM
                  </span>
                </div>
                <h4 className="text-sm sm:text-base font-bold text-white tracking-tight mt-0.5">
                  {activeDivision.name}
                </h4>
              </div>
            </div>

            {/* Metric Badge */}
            <div className="text-right shrink-0">
              <span className={`text-sm sm:text-base font-mono font-black ${activeDivision.accent} block`}>
                {activeDivision.metric}
              </span>
              <span className="text-[7.5px] font-mono text-gray-400 uppercase tracking-wider block">
                {activeDivision.metricLabel}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-gray-300 font-light leading-relaxed mt-2.5 mb-3">
            {activeDivision.details}
          </p>

          <div className="pt-2.5 border-t border-white/5 flex items-center justify-between">
            <span className="text-[8.5px] font-mono text-gray-400 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-gold-400" />
              <span>Cellular Ringfence Secured</span>
            </span>

            <button
              type="button"
              onClick={() => handleScrollTo(activeDivision.targetId)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-gold-400 to-gold-550 hover:from-gold-300 hover:to-gold-500 text-navy-950 text-[10px] font-mono font-black uppercase tracking-wider transition-all shadow-md shadow-gold-500/20 cursor-pointer transform hover:scale-[1.02]"
            >
              <span>Inspect Division</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Micro Telemetry Footer */}
      <div className="mt-4 pt-3 border-t border-white/5 grid grid-cols-3 gap-2 text-center text-[8px] font-mono text-gray-400">
        <div className="p-1 rounded bg-white/[0.02]">
          <span className="text-gray-500 block uppercase">Partitioning</span>
          <span className="text-gold-300 font-bold">100% Cellular</span>
        </div>
        <div className="p-1 rounded bg-white/[0.02]">
          <span className="text-gray-500 block uppercase">Lending Origin</span>
          <span className="text-cyan-300 font-bold">NMLS #2643979</span>
        </div>
        <div className="p-1 rounded bg-white/[0.02]">
          <span className="text-gray-500 block uppercase">Status</span>
          <span className="text-emerald-400 font-bold">Audit Parity 99.1%</span>
        </div>
      </div>
    </div>
  );
}
