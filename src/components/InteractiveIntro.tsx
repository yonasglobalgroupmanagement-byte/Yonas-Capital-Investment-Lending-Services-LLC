import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Building2, 
  Cpu, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2,
  Lock,
  Layers,
  ChevronRight,
  X
} from "lucide-react";

interface InteractiveIntroProps {
  isOpen: boolean;
  onComplete: (targetDivision?: string) => void;
}

interface DivisionNode {
  id: string;
  name: string;
  code: string;
  role: string;
  targetId: string;
  accent: string;
  borderGlow: string;
  icon: typeof Building2;
  telemetry: string;
}

const HOLDING_DIVISIONS: DivisionNode[] = [
  {
    id: "management",
    name: "Yonas Management Inc.",
    code: "DIV 01",
    role: "Dealership & Corporate Wholesale Operations",
    targetId: "management-operations",
    accent: "text-amber-400",
    borderGlow: "border-amber-400/40 hover:border-amber-300 hover:shadow-[0_0_30px_rgba(251,191,36,0.3)]",
    icon: Building2,
    telemetry: "Active Wholesale Hub"
  },
  {
    id: "enterprise",
    name: "Yonas Enterprise Inc.",
    code: "DIV 02",
    role: "Global Real Estate & Holding Structures",
    targetId: "enterprise-operations",
    accent: "text-blue-400",
    borderGlow: "border-blue-400/40 hover:border-blue-300 hover:shadow-[0_0_30px_rgba(96,165,250,0.3)]",
    icon: Layers,
    telemetry: "Direct Capital Placement"
  },
  {
    id: "analytica",
    name: "YonaAnalytica Inc.",
    code: "DIV 03",
    role: "Quantitative Reasoning & AI Diagnostics",
    targetId: "analytica",
    accent: "text-cyan-400",
    borderGlow: "border-cyan-400/50 hover:border-cyan-300 hover:shadow-[0_0_35px_rgba(0,240,255,0.4)]",
    icon: Cpu,
    telemetry: "Real-Time Grounding"
  },
  {
    id: "lending",
    name: "Yonas Capital & Lending",
    code: "DIV 04",
    role: "Commercial Debt, DSCR & Capital Deployment",
    targetId: "yonas-capital-lending",
    accent: "text-emerald-400",
    borderGlow: "border-emerald-400/40 hover:border-emerald-300 hover:shadow-[0_0_30px_rgba(52,211,153,0.3)]",
    icon: TrendingUp,
    telemetry: "Nationwide Wholesale MLO"
  }
];

export default function InteractiveIntro({ isOpen, onComplete }: InteractiveIntroProps) {
  const [progress, setProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [selectedDivision, setSelectedDivision] = useState<DivisionNode | null>(null);
  const [isInteracted, setIsInteracted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Responsive mobile detection to tune performance parameters
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768 || (typeof navigator !== 'undefined' && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent));
      setIsMobile(mobile);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Sequence progression - tuned for 60fps on mobile with 60% fewer re-renders & 2.5x faster progression
  useEffect(() => {
    if (!isOpen) return;

    // Mobile: increment by 5 every 28ms (~560ms total duration, silky smooth and fast)
    // Desktop: increment by 2 every 35ms (~1.7s total duration)
    const stepSize = isMobile ? 5 : 2;
    const intervalMs = isMobile ? 28 : 35;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + stepSize);
      });
    }, intervalMs);

    return () => clearInterval(interval);
  }, [isOpen, isMobile]);

  useEffect(() => {
    if (progress > 25 && activeStep === 0) setActiveStep(1);
    if (progress > 60 && activeStep === 1) setActiveStep(2);
    if (progress >= 100 && activeStep === 2) setActiveStep(3);
  }, [progress, activeStep]);

  // Handle keyboard ESC or Space to skip
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " ") {
        onComplete(selectedDivision?.targetId);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, selectedDivision, onComplete]);

  // Auto-complete transition on mobile so mobile visitors smoothly transition into the site
  useEffect(() => {
    if (!isOpen || !isMobile) return;
    if (progress >= 100 && !isInteracted) {
      const autoTimer = setTimeout(() => {
        onComplete(selectedDivision?.targetId);
      }, 750);
      return () => clearTimeout(autoTimer);
    }
  }, [isOpen, isMobile, progress, isInteracted, selectedDivision, onComplete]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.01 }}
        transition={{ duration: isMobile ? 0.25 : 0.5, ease: "easeInOut" }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#02050e] text-white overflow-y-auto overflow-x-hidden select-none transform-gpu"
      >
        {/* Background Cybernetic Matrix - simplified for mobile GPUs */}
        <div className="absolute inset-0 bg-[radial-gradient(#D4AF37_0.75px,transparent_0.75px)] [background-size:32px_32px] opacity-[0.03] pointer-events-none" />
        
        {/* Background Nebula Aura: Desktop uses soft blurs, mobile uses lightweight CSS gradients to prevent GPU raster thrash */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[350px] sm:w-[800px] h-[350px] sm:h-[800px] bg-gradient-to-b from-gold-500/10 via-cyan-500/5 to-transparent rounded-full blur-2xl sm:blur-[180px] pointer-events-none" />
        <div className="hidden sm:block absolute -bottom-40 right-[-10%] w-[650px] h-[650px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none" />
        <div className="hidden sm:block absolute top-[20%] left-[-10%] w-[550px] h-[550px] bg-emerald-500/5 rounded-full blur-[160px] pointer-events-none" />

        {/* Ambient Top & Bottom Laser Dividers */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-gold-400/80 to-transparent shadow-[0_0_15px_rgba(212,175,55,0.6)]" />
        <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent shadow-[0_0_15px_rgba(0,240,255,0.5)]" />

        {/* Top Control Bar */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-2 flex items-center justify-between z-20 shrink-0">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-gold-300 uppercase font-black truncate max-w-[210px] sm:max-w-none">
              SOVEREIGN CLEARANCE // PROTOCOL 01
            </span>
          </div>

          <button
            type="button"
            onClick={() => onComplete(selectedDivision?.targetId)}
            className="cursor-pointer inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 rounded-full bg-gold-400/10 hover:bg-gold-400/20 text-gold-300 hover:text-white border border-gold-400/40 text-[10px] font-mono tracking-wider uppercase transition-all shadow-md group touch-manipulation active:scale-95"
          >
            <span className="font-semibold">Skip Intro</span>
            <span className="hidden sm:inline text-[9px] text-gray-400 font-mono group-hover:text-gold-300">[ESC]</span>
            <X className="w-3.5 h-3.5 text-gold-400 group-hover:text-white" />
          </button>
        </div>

        {/* Main Central Stage */}
        <div className="relative z-10 w-full max-w-5xl px-4 sm:px-6 py-4 sm:py-8 my-auto flex flex-col items-center text-center">
          
          {/* Central Animated Monogram Insignia */}
          <motion.div
            initial={{ scale: isMobile ? 0.9 : 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: isMobile ? 0.35 : 0.6, ease: "easeOut" }}
            className="relative mb-3 sm:mb-6 cursor-pointer group"
            onClick={() => setIsInteracted(true)}
          >
            {/* Luminous Pulsing Pulse Rings */}
            <div className="hidden sm:block absolute -inset-4 rounded-3xl bg-gradient-to-r from-gold-500/20 via-cyan-500/20 to-gold-500/20 blur-xl opacity-75 group-hover:opacity-100 transition-opacity animate-pulse" />
            
            <div className="relative w-16 h-16 sm:w-28 sm:h-28 rounded-xl sm:rounded-2xl bg-gradient-to-br from-[#0c1836] via-[#050d22] to-[#02050f] border border-gold-400/60 sm:border-2 p-1.5 sm:p-2 shadow-[0_0_30px_rgba(212,175,55,0.3)] flex items-center justify-center overflow-hidden transform group-hover:scale-105 transition-transform duration-300">
              <img
                src="/yonas_logo.png"
                alt="Yonas Global Group LLC"
                className="w-full h-full object-cover scale-110 drop-shadow"
              />
              <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-emerald-400 border-2 border-navy-950 flex items-center justify-center">
                <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-white" />
              </div>
            </div>
          </motion.div>

          {/* Division Status Pill */}
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: isMobile ? 0.05 : 0.15, duration: isMobile ? 0.3 : 0.45 }}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 rounded-full bg-gradient-to-r from-gold-950/80 via-navy-900/80 to-gold-950/80 border border-gold-400/40 text-[9px] sm:text-[10px] font-mono tracking-widest text-gold-300 font-bold uppercase mb-2 sm:mb-4 shadow-[0_0_15px_rgba(212,175,55,0.2)] max-w-full overflow-hidden"
          >
            <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold-400 shrink-0" />
            <span className="truncate">SOVEREIGN ENTERPRISE HOLDING COMPANY</span>
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 shrink-0" />
            <span className="hidden sm:inline text-gold-200/90 font-normal font-mono text-[9px] tracking-wider animate-hub-pulse truncate whitespace-nowrap" title="DENVER, CO | ATLANTA, GA | LOS ANGELES, CA | WASHINGTON, D.C. | ADDIS ABABA, ETHIOPIA">
              DENVER, CO | ATLANTA, GA | LOS ANGELES, CA | WASHINGTON, D.C. | ADDIS ABABA, ETHIOPIA |
            </span>
          </motion.div>

          {/* Monumental Headline */}
          <motion.h1
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: isMobile ? 0.1 : 0.25, duration: isMobile ? 0.35 : 0.55 }}
            className="font-display font-black text-2xl sm:text-5xl lg:text-7xl tracking-tight leading-[1.1] text-white"
          >
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-100 via-gold-300 to-amber-400 animate-title-shimmer-glow select-none">
              YONAS GLOBAL GROUP LLC
            </span>
          </motion.h1>

          {/* Global Location Hubs with Decorative Diamond Separators */}
          <motion.p
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: isMobile ? 0.15 : 0.35, duration: isMobile ? 0.35 : 0.55 }}
            className="text-[10px] sm:text-xs md:text-sm font-mono tracking-wider sm:tracking-widest text-gold-200/90 mt-2 sm:mt-4 max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3 gap-y-1 sm:gap-y-2 uppercase leading-relaxed"
          >
            {[
              "DENVER, CO",
              "ATLANTA, GA",
              "LOS ANGELES, CA",
              "WASHINGTON, D.C.",
              "ADDIS ABABA, ETHIOPIA"
            ].map((city, idx, arr) => (
              <span key={city} className="inline-flex items-center gap-2 sm:gap-3">
                <span className="font-semibold text-white/95 hover:text-gold-300 transition-colors tracking-wider sm:tracking-widest">
                  {city}
                </span>
                {idx < arr.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="relative inline-flex items-center justify-center w-2 sm:w-2.5 h-2 sm:h-2.5"
                  >
                    <span className="w-1.5 h-1.5 rotate-45 bg-gradient-to-br from-amber-300 via-gold-400 to-amber-500 shadow-[0_0_6px_rgba(245,158,11,0.8)] inline-block" />
                  </span>
                )}
              </span>
            ))}
          </motion.p>

          {/* Interactive Division Quick Selector */}
          <motion.div
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: isMobile ? 0.2 : 0.45, duration: isMobile ? 0.35 : 0.55 }}
            className="mt-4 sm:mt-8 w-full max-w-4xl"
          >
            <div className="flex items-center justify-between text-[9px] sm:text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2 sm:mb-3 px-1 sm:px-2">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-gold-400" />
                Select a Holding Division to Enter Directly:
              </span>
              <span className="text-gold-300 font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rotate-45 bg-gold-400 inline-block" />
                4 Active Hubs
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
              {HOLDING_DIVISIONS.map((division) => {
                const Icon = division.icon;
                const isSelected = selectedDivision?.id === division.id;

                return (
                  <button
                    key={division.id}
                    type="button"
                    onClick={() => {
                      setSelectedDivision(division);
                      setIsInteracted(true);
                    }}
                    className={`p-2.5 sm:p-3.5 rounded-lg sm:rounded-xl text-left border transition-all duration-150 cursor-pointer flex flex-col justify-between group relative overflow-hidden touch-manipulation active:scale-[0.98] ${
                      isSelected
                        ? "bg-[#091a3c] border-gold-400 shadow-[0_0_20px_rgba(212,175,55,0.35)] transform scale-[1.02]"
                        : `bg-[#040d24]/90 ${division.borderGlow}`
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1 sm:mb-2">
                        <span className={`text-[8px] sm:text-[9px] font-mono font-bold flex items-center gap-1 ${division.accent}`}>
                          <span className="w-1 h-1 rotate-45 bg-current opacity-80 inline-block" />
                          {division.code}
                        </span>
                        <div className="p-1 rounded bg-white/5 group-hover:bg-white/10 transition-colors">
                          <Icon className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${division.accent}`} />
                        </div>
                      </div>
                      <div className="text-[11px] sm:text-xs font-bold text-white tracking-tight line-clamp-1 group-hover:text-gold-200 transition-colors">
                        {division.name}
                      </div>
                      <p className="text-[9px] sm:text-[10px] text-gray-400 mt-0.5 sm:mt-1 line-clamp-2 leading-tight sm:leading-relaxed">
                        {division.role}
                      </p>
                    </div>

                    <div className="mt-2 sm:mt-3 pt-1.5 sm:pt-2 border-t border-white/5 flex items-center justify-between text-[8px] sm:text-[9px] font-mono">
                      <span className="text-gray-400 flex items-center gap-1 truncate max-w-[85%]">
                        <span className="w-1 h-1 rotate-45 bg-gold-400/70 inline-block" />
                        {division.telemetry}
                      </span>
                      <ChevronRight className="w-3 h-3 text-gray-400 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Interactive Progress Bar & Action CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: isMobile ? 0.25 : 0.5, duration: 0.35 }}
            className="mt-4 sm:mt-8 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full max-w-md justify-center"
          >
            <button
              type="button"
              onClick={() => onComplete(selectedDivision?.targetId)}
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-gold-400 to-amber-500 hover:from-amber-300 hover:to-gold-300 text-navy-950 font-black text-xs font-mono tracking-widest uppercase transition-all duration-200 shadow-xl shadow-gold-500/25 hover:shadow-gold-400/40 cursor-pointer transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 touch-manipulation"
            >
              <span>{selectedDivision ? `Enter ${selectedDivision.name}` : "Enter Executive Portal"}</span>
              <ArrowRight className="w-4 h-4 text-navy-950" />
            </button>
          </motion.div>

          {/* Telemetry Loading Feed Bar */}
          <div className="w-full max-w-md mt-4 sm:mt-6">
            <div className="flex items-center justify-between text-[8px] sm:text-[9px] font-mono text-gray-400 mb-1">
              <span>INITIALIZING EXECUTIVE ENVIRONMENT</span>
              <span className="text-gold-300 font-bold">{progress}%</span>
            </div>
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-gold-400 via-cyan-400 to-amber-400 transition-all duration-100 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

        </div>

        {/* Bottom Ambient Monogram Footnote */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pb-3 sm:pb-6 pt-2 flex flex-col sm:flex-row items-center justify-between text-[8px] sm:text-[9px] font-mono text-gray-500 z-10 gap-1 sm:gap-2 shrink-0 text-center sm:text-left">
          <span>YONAS GLOBAL GROUP LLC · SOVEREIGN ASSET MANAGEMENT &amp; UNDERWRITING</span>
          <span className="text-gray-400">SOC 2 TYPE II VERIFIED · REAL-TIME TELEMETRY</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
