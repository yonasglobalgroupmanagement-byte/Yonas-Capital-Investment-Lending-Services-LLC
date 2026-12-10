import { useState, useRef, useCallback, useEffect, MouseEvent } from "react";
import { ArrowDown, CornerDownRight, ArrowUpRight, ShieldCheck, Cpu, Coins, Sparkles } from "lucide-react";

const FULL_MISSION_STATEMENT =
  "Yonas Global Group LLC is a modern umbrella company built to oversee, structure, and scale business operations across management, lending, capital strategy, brand development, and AI-driven analytics. We build premium, investor-ready avenues for persistent corporate protection.";

interface HeroProps {
  onExploreClick: () => void;
  onContactClick: () => void;
}

export default function Hero({ onExploreClick, onContactClick }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  const [mousePos, setMousePos] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const [headlineCoord, setHeadlineCoord] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isTitleHovered, setIsTitleHovered] = useState<boolean>(false);

  // AI-Driven Mission Statement Typewriter States
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    // Check if user prefers reduced motion
    if (typeof window !== "undefined") {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) {
        setDisplayedText(FULL_MISSION_STATEMENT);
        setIsCompleted(true);
        return;
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasTriggeredRef.current) {
          hasTriggeredRef.current = true;
          // Initial cinematic pause before starting typewriter disclosure
          const timeoutId = setTimeout(() => {
            setIsTyping(true);
            let idx = 0;
            const timer = setInterval(() => {
              idx += 1;
              setDisplayedText(FULL_MISSION_STATEMENT.slice(0, idx));
              if (idx >= FULL_MISSION_STATEMENT.length) {
                clearInterval(timer);
                setIsTyping(false);
                setIsCompleted(true);
              }
            }, 11);
          }, 300);
        }
      },
      { threshold: 0.15 }
    );

    if (paragraphRef.current) {
      observer.observe(paragraphRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent<HTMLElement>) => {
    if (heroRef.current) {
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      });
    }

    if (headlineRef.current) {
      const headRect = headlineRef.current.getBoundingClientRect();
      setHeadlineCoord({
        x: e.clientX - headRect.left,
        y: e.clientY - headRect.top,
      });
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    setMousePos((prev) => ({ ...prev, active: false }));
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden"
    >
      {/* Dynamic Ambient Backdrops & Mouse-Following Light Spotlight */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-electric-blue/5 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '8s' }} />
        
        {/* Ambient Mouse-Following Light Spotlight */}
        <div
          className="absolute inset-0 transition-opacity duration-300 ease-out"
          style={{
            opacity: mousePos.active ? 1 : 0.35,
            background: mousePos.active
              ? `radial-gradient(750px circle at ${mousePos.x}px ${mousePos.y}px, rgba(226, 205, 149, 0.16) 0%, rgba(0, 240, 255, 0.08) 35%, transparent 75%)`
              : `radial-gradient(750px circle at 45% 35%, rgba(226, 205, 149, 0.08) 0%, transparent 70%)`,
          }}
        />

        {/* Focused Inner Core Spotlight Beam */}
        <div
          className="absolute inset-0 transition-opacity duration-200 ease-out"
          style={{
            opacity: mousePos.active ? 1 : 0,
            background: `radial-gradient(340px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 242, 205, 0.22) 0%, rgba(212, 175, 55, 0.10) 45%, transparent 80%)`,
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 flex flex-col justify-center">
          
          {/* SECURED SECTOR PLACEMENT LABEL */}
          <div className="inline-flex items-center gap-2.5 mb-6 text-left border-l-2 border-gold-400 pl-3 py-0.5">
            <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0" />
            <span className="text-[11px] font-mono tracking-[0.2em] text-gold-300 uppercase font-semibold">
              Global Holding Matrix · Sovereign Capital & Operations
            </span>
          </div>

          {/* MAIN PERSUASIVE DISPLAY TYPOGRAPHY WITH DYNAMIC SPOTLIGHT ILLUMINATION & ON-HOVER METADATA SUB-HEADING */}
          <h1
            ref={headlineRef}
            onMouseEnter={() => setIsTitleHovered(true)}
            onMouseLeave={() => setIsTitleHovered(false)}
            className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1] mb-6 relative select-none group/title cursor-default"
          >
            {/* Primary Base Text */}
            <span className="relative z-10 block">
              Building Global Enterprises Through{" "}
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-gold-100 via-gold-300 to-gold-550 italic font-semibold">
                Strategy, Capital,
              </span>{" "}
              Management, and{" "}
              <span className="text-electric-blue hover:brightness-110 transition-all font-mono">
                Intelligence.
              </span>
            </span>

            {/* Mouse-following spotlight text highlight layer */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 z-20 pointer-events-none select-none text-transparent bg-clip-text transition-opacity duration-150"
              style={{
                backgroundImage: mousePos.active
                  ? `radial-gradient(320px circle at ${headlineCoord.x}px ${headlineCoord.y}px, rgba(255, 255, 255, 0.98) 0%, rgba(246, 224, 150, 0.92) 30%, rgba(0, 240, 255, 0.45) 60%, transparent 85%)`
                  : "none",
                opacity: mousePos.active ? 1 : 0,
                WebkitTextFillColor: "transparent",
                WebkitBackgroundClip: "text",
                filter: "drop-shadow(0 0 18px rgba(226, 205, 149, 0.6)) drop-shadow(0 0 35px rgba(0, 240, 255, 0.35))",
              }}
            >
              Building Global Enterprises Through{" "}
              <span className="italic font-semibold">
                Strategy, Capital,
              </span>{" "}
              Management, and{" "}
              <span className="font-mono">
                Intelligence.
              </span>
            </span>

            {/* Dynamically Revealed Secondary Metadata Sub-Heading on Hover */}
            <span
              className={`block overflow-hidden transition-all duration-500 ease-out ${
                isTitleHovered
                  ? "max-h-32 opacity-100 mt-4 translate-y-0"
                  : "max-h-0 opacity-0 mt-0 -translate-y-2 group-hover/title:max-h-32 group-hover/title:opacity-100 group-hover/title:mt-4 group-hover/title:translate-y-0"
              }`}
            >
              <span className="flex flex-col sm:flex-row sm:items-center gap-3 pt-3 border-t border-gold-400/20 text-left">
                <span className="text-[11px] font-mono tracking-wider text-gold-300 uppercase font-semibold shrink-0 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                  Holding Architecture
                </span>
                <span className="text-xs font-sans text-gray-300 tracking-normal leading-relaxed">
                  Integrated Multi-Sector Matrix · Management · Lending Services (NMLS ID: 2643979) · Analytica · Brand Governance
                </span>
              </span>
            </span>
          </h1>

          {/* EXECUTIVE SUBHEADLINE - MISSION STATEMENT DISCLOSURE */}
          <p
            ref={paragraphRef}
            className="text-base sm:text-lg text-gray-300 tracking-wide font-light max-w-2xl leading-relaxed mb-10 min-h-[5.5rem] sm:min-h-[5rem] relative transition-colors duration-500"
          >
            {/* Executive Statement Kicker */}
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase text-gold-400 tracking-widest font-semibold mr-2.5 select-none align-middle">
              <span className={`w-1.5 h-1.5 rounded-full ${isTyping ? "bg-gold-400 animate-pulse" : "bg-emerald-400"} inline-block`} />
              <span>Executive Mandate /</span>
            </span>

            {/* Rendered Typewritten Text */}
            <span className="text-gray-200">
              {displayedText}
            </span>

            {/* Glowing AI Cursor */}
            {isTyping && (
              <span
                className="inline-block w-1.5 h-4 sm:h-5 ml-1 bg-gradient-to-b from-cyan-300 via-gold-300 to-cyan-400 animate-pulse align-middle shadow-[0_0_12px_rgba(0,240,255,0.9)]"
                aria-hidden="true"
              />
            )}

            {/* Screen Reader Full Statement */}
            <span className="sr-only">{FULL_MISSION_STATEMENT}</span>
          </p>

          {/* DYNAMIC TWO-BUTTON ACTION PATHS */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              onClick={onExploreClick}
              className="px-8 py-4 rounded bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-navy-950 font-bold text-sm tracking-widest uppercase transition-all shadow-lg shadow-gold-500/15 hover:shadow-gold-400/30 flex items-center justify-center gap-2 group active:translate-y-0.5 cursor-pointer interactive-btn-glow"
            >
              <span>Explore Our Companies</span>
              <CornerDownRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
            <button
              onClick={onContactClick}
              className="px-8 py-4 rounded border border-gold-400/30 bg-navy-950/40 text-gold-200 hover:text-white hover:border-gold-300 font-bold text-sm tracking-widest uppercase transition-all flex items-center justify-center gap-2 active:translate-y-0.5 cursor-pointer interactive-btn-glow group"
            >
              <span>Schedule a Consultation</span>
              <ArrowUpRight className="w-4 h-4 text-electric-blue group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Live System Indicators (Corporate Credentials) */}
          <div className="grid grid-cols-3 gap-4 pt-10 mt-10 border-t border-white/5">
            
            {/* Card 1: 5 Divisions */}
            <div className="relative group cursor-pointer">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 group-hover:border-gold-400/50 group-hover:bg-white/[0.04] transition-all interactive-stat-hover relative overflow-hidden">
                <div className="font-display font-semibold text-2xl sm:text-3xl text-white flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="group-hover:text-gold-300 transition-colors">5</span>
                    <span className="text-gold-400 text-xs sm:text-sm">Divisions</span>
                  </div>
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400/40 group-hover:bg-gold-400 group-hover:animate-pulse transition-all" />
                </div>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-[10px] font-mono tracking-widest text-gray-400 uppercase group-hover:text-gold-200/80 transition-colors">
                    Subsidiary Arms
                  </p>
                  <span className="text-[8px] font-mono text-gold-400/0 group-hover:text-gold-400/80 transition-colors tracking-tight">
                    Insight ↑
                  </span>
                </div>
              </div>

              {/* Glassmorphic Secondary Card: 5 Divisions */}
              <div className="absolute left-0 top-full mt-2.5 z-40 pointer-events-none group-hover:pointer-events-auto opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300 ease-out w-[280px] sm:w-[320px]">
                <div className="glass-panel-gold rounded-xl p-3.5 border border-gold-400/40 bg-navy-950/80 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-left ring-1 ring-gold-400/20">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-gold-400/20">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
                      <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-gold-300">
                        Mission Insight
                      </span>
                    </div>
                    <span className="text-[8px] font-mono text-gold-400 bg-gold-400/10 px-1.5 py-0.5 rounded border border-gold-400/30 font-semibold tracking-wider">
                      5 SUBSIDIARIES
                    </span>
                  </div>
                  <p className="text-[11px] font-sans text-gray-200 leading-relaxed font-light mb-2.5">
                    Statutory corporate umbrella holding architecture isolating liabilities across Management, Capital Strategy, YonaAnalytica, and Lending Services.
                  </p>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-[9px] font-mono">
                    <div className="bg-white/[0.03] p-1.5 rounded border border-white/5">
                      <span className="text-gray-400 block text-[8px] uppercase">Corporate Parent</span>
                      <span className="text-gold-300 font-semibold">Yonas Global LLC</span>
                    </div>
                    <div className="bg-white/[0.03] p-1.5 rounded border border-white/5">
                      <span className="text-gray-400 block text-[8px] uppercase">Governance</span>
                      <span className="text-cyan-300 font-semibold">Fiduciary Board</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: 6 Offices */}
            <div className="relative group cursor-pointer">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 group-hover:border-cyan-400/50 group-hover:bg-white/[0.04] transition-all interactive-stat-hover relative overflow-hidden">
                <div className="font-display font-semibold text-2xl sm:text-3xl text-white flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="group-hover:text-cyan-300 transition-colors">6</span>
                    <span className="text-electric-blue text-xs sm:text-sm">Offices</span>
                  </div>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/40 group-hover:bg-cyan-400 group-hover:animate-pulse transition-all" />
                </div>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-[10px] font-mono tracking-widest text-gray-400 uppercase group-hover:text-cyan-200/80 transition-colors">
                    Global Hubs
                  </p>
                  <span className="text-[8px] font-mono text-cyan-400/0 group-hover:text-cyan-400/80 transition-colors tracking-tight">
                    Insight ↑
                  </span>
                </div>
              </div>

              {/* Glassmorphic Secondary Card: 6 Global Hubs */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2.5 z-40 pointer-events-none group-hover:pointer-events-auto opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300 ease-out w-[280px] sm:w-[320px]">
                <div className="glass-panel rounded-xl p-3.5 border border-cyan-400/40 bg-navy-950/80 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-left ring-1 ring-cyan-400/20">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-cyan-400/20">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                      <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-cyan-300">
                        Mission Insight
                      </span>
                    </div>
                    <span className="text-[8px] font-mono text-cyan-400 bg-cyan-500/10 px-1.5 py-0.5 rounded border border-cyan-400/30 font-semibold tracking-wider">
                      GLOBAL DESKS
                    </span>
                  </div>
                  <p className="text-[11px] font-sans text-gray-200 leading-relaxed font-light mb-2.5">
                    Coordinated international network linking Addis Ababa headquarters with financial capitals in New York, London, Zurich, Tokyo, and Dubai.
                  </p>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-[9px] font-mono">
                    <div className="bg-white/[0.03] p-1.5 rounded border border-white/5">
                      <span className="text-gray-400 block text-[8px] uppercase">Headquarters</span>
                      <span className="text-gold-300 font-semibold">Addis Ababa</span>
                    </div>
                    <div className="bg-white/[0.03] p-1.5 rounded border border-white/5">
                      <span className="text-gray-400 block text-[8px] uppercase">Exchange Desk</span>
                      <span className="text-cyan-300 font-semibold">NYC Wall St</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Multi Sector (Targeted Element) */}
            <div className="relative group cursor-pointer">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 group-hover:border-gold-400/50 group-hover:bg-white/[0.04] transition-all interactive-stat-hover relative overflow-hidden">
                <div className="font-display font-semibold text-2xl sm:text-3xl text-white flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="group-hover:text-gold-300 transition-colors">Multi</span>
                    <span className="text-gold-400 text-xs sm:text-sm">Sector</span>
                  </div>
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400/40 group-hover:bg-gold-400 group-hover:animate-pulse transition-all" />
                </div>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-[10px] font-mono tracking-widest text-gray-400 uppercase group-hover:text-gold-200/80 transition-colors">
                    Operating Matrix
                  </p>
                  <span className="text-[8px] font-mono text-gold-400/0 group-hover:text-gold-400/80 transition-colors tracking-tight">
                    Insight ↑
                  </span>
                </div>
              </div>

              {/* Subtle, High-Transparency Glassmorphism Secondary Card with Mission Insight Metadata */}
              <div className="absolute right-0 top-full mt-2.5 z-40 pointer-events-none group-hover:pointer-events-auto opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300 ease-out w-[290px] sm:w-[330px]">
                <div className="glass-panel-gold rounded-xl p-3.5 border border-gold-400/40 bg-navy-950/80 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] text-left ring-1 ring-gold-400/20">
                  {/* Header: Mission Insight */}
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-gold-400/20">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-gold-400 animate-pulse" />
                      <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-gold-300">
                        Mission Insight
                      </span>
                    </div>
                    <span className="text-[8px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-400/30 font-semibold tracking-wider">
                      ACTIVE HOLDING
                    </span>
                  </div>

                  {/* Metadata Core Narrative */}
                  <p className="text-[11px] font-sans text-gray-200 leading-relaxed font-light mb-2.5">
                    Integrated holding matrix orchestrating 5 specialized operating divisions. Cellular asset ringfencing ensures cross-jurisdictional isolation, capital resilience, and institutional compliance.
                  </p>

                  {/* Structured Micro-Metrics */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 text-[9px] font-mono">
                    <div className="bg-white/[0.03] p-1.5 rounded border border-white/5">
                      <span className="text-gray-400 block text-[8px] uppercase">Risk Partitioning</span>
                      <span className="text-gold-300 font-semibold">100% Cellular</span>
                    </div>
                    <div className="bg-white/[0.03] p-1.5 rounded border border-white/5">
                      <span className="text-gray-400 block text-[8px] uppercase">Oversight Mandate</span>
                      <span className="text-cyan-300 font-semibold">Fiduciary Desk</span>
                    </div>
                  </div>

                  {/* Micro Footer Indicator */}
                  <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-between text-[8px] font-mono text-gray-400">
                    <span className="flex items-center gap-1 text-gold-400/90">
                      <ShieldCheck className="w-3 h-3 text-gold-400" />
                      <span>Sovereign Risk Isolated</span>
                    </span>
                    <span className="text-gray-400">NMLS ID: 2643979</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

      </div>

      {/* Anchor scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-10">
        <span className="text-[9px] font-mono tracking-widest text-gold-400/60 uppercase">
          Structure Overview
        </span>
        <ArrowDown className="w-4 h-4 text-gold-400/60 animate-bounce" />
      </div>

    </section>
  );
}
