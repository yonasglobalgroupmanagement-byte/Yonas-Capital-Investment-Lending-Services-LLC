import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Clock, 
  Check, 
  CheckCircle2, 
  ArrowRight, 
  Compass,
  LucideIcon 
} from "lucide-react";

export interface StepItem {
  step: number;
  phase: string;
  title: string;
  description: string;
  timeline: string;
  completionPercentage: number;
  statusBadge: string;
  clarityInsight: string;
  deliverables: string[];
  icon: LucideIcon;
}

interface StepProgressIndicatorProps {
  sectionId?: string;
  badgeText: string;
  title: string;
  subtitle: string;
  steps: StepItem[];
  themeColor?: "gold" | "cyan" | "emerald" | "amber";
  onAction?: (stepNumber: number) => void;
  actionButtonLabel?: string;
}

export default function StepProgressIndicator({
  sectionId = "three-steps-to-get-started",
  badgeText,
  title,
  subtitle,
  steps,
  themeColor = "gold",
  onAction,
  actionButtonLabel = "Initiate This Step"
}: StepProgressIndicatorProps) {
  const [selectedStepIndex, setSelectedStepIndex] = useState<number>(0);
  const [hoveredStepIndex, setHoveredStepIndex] = useState<number | null>(null);

  if (!steps || steps.length === 0) {
    return null;
  }

  // Active step is the hovered one (for preview) or selected one
  const activeStep = hoveredStepIndex !== null ? hoveredStepIndex : selectedStepIndex;
  const currentStepData = steps[activeStep] || steps[0];

  // Theme style mapping
  const themeStyles = {
    gold: {
      badgeBg: "bg-gold-400/10 border-gold-400/20 text-gold-300",
      accentText: "text-gold-300",
      accentBorder: "border-gold-400/30",
      activeBorder: "border-gold-400",
      glowBg: "bg-gold-400/15",
      buttonBg: "bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 text-navy-950",
      barGradient: "bg-gradient-to-r from-amber-500 via-gold-400 to-emerald-400",
      nodeActive: "bg-gradient-to-br from-gold-300 via-gold-400 to-amber-500 text-navy-950 ring-4 ring-gold-400/40 step-node-active-anim",
    },
    cyan: {
      badgeBg: "bg-cyan-500/10 border-cyan-400/30 text-cyan-300",
      accentText: "text-cyan-300",
      accentBorder: "border-cyan-400/30",
      activeBorder: "border-cyan-400",
      glowBg: "bg-cyan-400/15",
      buttonBg: "bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 text-navy-950",
      barGradient: "bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400",
      nodeActive: "bg-gradient-to-br from-cyan-300 via-sky-400 to-blue-500 text-navy-950 ring-4 ring-cyan-400/40 step-node-active-anim",
    },
    emerald: {
      badgeBg: "bg-emerald-500/10 border-emerald-400/30 text-emerald-300",
      accentText: "text-emerald-300",
      accentBorder: "border-emerald-400/30",
      activeBorder: "border-emerald-400",
      glowBg: "bg-emerald-400/15",
      buttonBg: "bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-600 text-navy-950",
      barGradient: "bg-gradient-to-r from-emerald-500 via-teal-400 to-gold-400",
      nodeActive: "bg-gradient-to-br from-emerald-300 via-teal-400 to-emerald-500 text-navy-950 ring-4 ring-emerald-400/40 step-node-active-anim",
    },
    amber: {
      badgeBg: "bg-amber-500/10 border-amber-400/30 text-amber-300",
      accentText: "text-amber-300",
      accentBorder: "border-amber-400/30",
      activeBorder: "border-amber-400",
      glowBg: "bg-amber-400/15",
      buttonBg: "bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600 text-navy-950",
      barGradient: "bg-gradient-to-r from-amber-500 via-gold-400 to-emerald-400",
      nodeActive: "bg-gradient-to-br from-amber-300 via-orange-400 to-amber-500 text-navy-950 ring-4 ring-amber-400/40 step-node-active-anim",
    }
  }[themeColor];

  return (
    <div className="space-y-10 my-16" id={sectionId}>
      {/* Header Narrative */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className={`text-[11px] font-mono tracking-[0.25em] uppercase font-semibold inline-flex items-center gap-2 border-b pb-1.5 ${themeStyles.accentText} ${themeStyles.accentBorder}`}>
          <Compass className="w-3.5 h-3.5" />
          {badgeText}
        </span>
        <h2 className="text-2xl sm:text-4xl font-serif text-white">
          {title}
        </h2>
        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* STEP-BY-STEP PROGRESS INDICATOR HUD */}
      <div className="rounded-2xl bg-gradient-to-br from-[#060D1F] via-[#050A19] to-[#02050E] border border-white/10 p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-8 backdrop-blur-md">
        
        {/* Dynamic ambient glow positioned relative to active step */}
        <div 
          className={`absolute -top-24 w-80 h-80 ${themeStyles.glowBg} blur-[90px] rounded-full pointer-events-none transition-all duration-700 ease-out`}
          style={{
            left: activeStep === 0 ? "16%" : activeStep === 1 ? "50%" : "84%",
            transform: "translateX(-50%)"
          }}
        />

        {/* Tracker Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10 relative z-10">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl ${themeStyles.badgeBg} flex items-center justify-center shrink-0 shadow-lg`}>
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="text-[10px] font-mono tracking-widest uppercase font-semibold flex items-center gap-2">
                <span className={themeStyles.accentText}>Sequential Execution Framework</span>
              </div>
              <div className="text-base sm:text-lg font-serif text-white flex items-center gap-2 mt-0.5">
                <span>{currentStepData.statusBadge}</span>
                <span className="text-xs font-mono text-emerald-300 bg-emerald-500/15 px-2.5 py-0.5 rounded border border-emerald-500/30 font-bold">
                  {currentStepData.completionPercentage}% Complete
                </span>
              </div>
            </div>
          </div>

          {/* Velocity & Status Chips */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/50 border border-white/10 text-xs font-mono text-gray-300">
              <Clock className="w-3.5 h-3.5 text-gold-400" />
              <span>Velocity: <strong className="text-white font-medium">{currentStepData.timeline}</strong></span>
            </div>
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono ${themeStyles.badgeBg}`}>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Step {activeStep + 1} of {steps.length} {hoveredStepIndex !== null ? "Previewed" : "Active"}</span>
            </div>
          </div>
        </div>

        {/* Interactive Progress Rail with 3 Milestone Nodes */}
        <div className="relative pt-6 pb-4 px-3 sm:px-8">
          
          {/* Progress Rail Track */}
          <div className="relative h-3 sm:h-3.5 w-full bg-black/70 border border-white/15 rounded-full overflow-hidden shadow-inner p-0.5 step-rail-hover-glow">
            <motion.div
              className={`h-full rounded-full relative transition-all duration-300 step-progress-bar-anim ${
                hoveredStepIndex !== null ? "step-beam-active shadow-[0_0_14px_rgba(226,205,149,0.9)]" : themeStyles.barGradient
              }`}
              initial={false}
              animate={{
                width: activeStep === 0 ? "33.33%" : activeStep === 1 ? "66.66%" : "100%"
              }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
            >
              {/* Glowing Leading Edge */}
              <div className="absolute right-0 top-0 bottom-0 w-4 bg-white blur-[2px] opacity-90" />
              <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_#FFF]" />
            </motion.div>
          </div>

          {/* Milestone Circular Nodes with CSS Hover Animation */}
          <div className="relative flex justify-between items-center -mt-4 sm:-mt-4.5">
            {steps.map((stepItem, idx) => {
              const isNodeActive = idx === activeStep;
              const isNodeCompleted = idx < activeStep || (activeStep === steps.length - 1 && idx === steps.length - 1);
              const isHovered = hoveredStepIndex === idx;

              return (
                <div 
                  key={stepItem.step}
                  className="flex flex-col items-center group cursor-pointer relative"
                  onClick={() => setSelectedStepIndex(idx)}
                  onMouseEnter={() => setHoveredStepIndex(idx)}
                  onMouseLeave={() => setHoveredStepIndex(null)}
                >
                  {/* Floating Tooltip Bubble on Hover */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.9 }}
                        animate={{ opacity: 1, y: -4, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.9 }}
                        transition={{ duration: 0.15 }}
                        className="absolute -top-11 px-2.5 py-1 rounded bg-black/95 border border-gold-400/60 shadow-xl shadow-gold-500/20 text-[10px] font-mono text-gold-200 whitespace-nowrap z-30 pointer-events-none"
                      >
                        <span className="text-white font-semibold">Step {stepItem.step}:</span> {stepItem.phase} ({stepItem.completionPercentage}%)
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="relative">
                    {/* CSS Ripple Ring on Hover */}
                    {(isHovered || isNodeActive) && (
                      <span className="absolute -inset-2.5 rounded-full border-2 border-gold-400/70 step-ripple-anim pointer-events-none" />
                    )}

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.22 }}
                      whileTap={{ scale: 0.92 }}
                      className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-300 relative z-20 cursor-pointer step-node-hover-bounce ${
                        isNodeActive
                          ? themeStyles.nodeActive
                          : isNodeCompleted
                          ? "bg-emerald-500/90 text-navy-950 font-bold shadow-lg shadow-emerald-500/25 border border-emerald-400 hover:ring-2 hover:ring-emerald-300"
                          : "bg-[#0A1329] border border-white/20 text-gray-400 hover:border-gold-400 hover:text-white"
                      }`}
                    >
                      {isNodeCompleted ? (
                        <Check className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                      ) : (
                        <span className="text-xs sm:text-sm font-mono font-bold">
                          {stepItem.step}
                        </span>
                      )}
                    </motion.button>
                  </div>

                  {/* Milestone Label */}
                  <span className={`mt-2.5 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-center transition-colors duration-200 ${
                    isNodeActive 
                      ? `${themeStyles.accentText} font-bold drop-shadow-[0_0_8px_rgba(226,205,149,0.5)]` 
                      : isNodeCompleted 
                      ? "text-emerald-400 font-medium" 
                      : "text-gray-400 group-hover:text-gold-200"
                  }`}>
                    {stepItem.phase}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Immediate Feedback & Guidance Drawer */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="p-5 sm:p-6 rounded-xl bg-black/55 border border-white/10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center shadow-xl"
          >
            {/* Left: Step Overview & Guidance */}
            <div className="lg:col-span-2 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-xs font-mono uppercase tracking-wider font-semibold ${themeStyles.accentText}`}>
                  Step {currentStepData.step} Focus • {currentStepData.phase}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-300">
                  Est. Timeline: {currentStepData.timeline}
                </span>
                {hoveredStepIndex !== null && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-gold-400/20 text-gold-300 border border-gold-400/30">
                    Interactive Hover Feedback
                  </span>
                )}
              </div>

              <h3 className="text-lg sm:text-xl font-serif text-white">
                {currentStepData.title}
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                {currentStepData.description}
              </p>

              {/* Immediate Feedback Insight */}
              <div className="p-3.5 rounded-lg bg-white/[0.03] border border-white/10 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <p className="text-xs text-gold-200/95 leading-relaxed font-light">
                  <strong className="text-gold-300 font-medium">Strategic Impact: </strong>
                  {currentStepData.clarityInsight}
                </p>
              </div>
            </div>

            {/* Right: Stage Deliverables List */}
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">
                  Step {currentStepData.step} Deliverables
                </span>
                <span className="text-[10px] font-mono text-emerald-400 font-bold">
                  {currentStepData.completionPercentage}% Cleared
                </span>
              </div>
              <ul className="space-y-1.5">
                {currentStepData.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>

      {/* 3 STEP CARDS WITH REAL-TIME HOVER CSS ANIMATIONS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        {steps.map((stepItem, idx) => {
          const Icon = stepItem.icon;
          const isHoveredOrActive = idx === activeStep;
          const isCompleted = idx < activeStep;

          return (
            <motion.div
              key={idx}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              onMouseEnter={() => setHoveredStepIndex(idx)}
              onMouseLeave={() => setHoveredStepIndex(null)}
              onClick={() => setSelectedStepIndex(idx)}
              className={`p-6 sm:p-7 rounded-2xl transition-all duration-300 space-y-5 relative cursor-pointer flex flex-col justify-between step-shimmer-card step-card-hover-feedback ${
                isHoveredOrActive
                  ? `bg-gradient-to-b from-[#0E1B40] via-[#09132E] to-[#040815] border-2 ${themeStyles.activeBorder} shadow-2xl shadow-gold-500/20 is-step-active`
                  : "bg-white/[0.02] border border-white/10 hover:border-gold-400/50 hover:bg-white/[0.04] opacity-85 hover:opacity-100"
              }`}
            >
              {/* Top CSS Animated Progress Indicator Bar for this Step Card */}
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ease-out ${
                    isHoveredOrActive 
                      ? "w-full step-beam-active shadow-[0_0_10px_rgba(226,205,149,0.8)]" 
                      : isCompleted 
                      ? "w-full bg-emerald-500" 
                      : "w-0 bg-gold-400/30"
                  }`}
                />
              </div>

              {/* Active step radial glow backdrop */}
              {isHoveredOrActive && (
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(234,179,8,0.12),transparent_70%)] rounded-2xl pointer-events-none" />
              )}

              <div className="space-y-4 relative z-10">
                {/* Step Card Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className={`text-3xl font-serif font-bold transition-colors ${
                      isHoveredOrActive ? `${themeStyles.accentText} drop-shadow-[0_0_8px_rgba(226,205,149,0.4)]` : "text-gray-500"
                    }`}>
                      0{stepItem.step}
                    </span>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                      isHoveredOrActive
                        ? `${themeStyles.buttonBg} shadow-md rotate-3 scale-110`
                        : `${themeStyles.badgeBg} border`
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full border transition-all ${
                    isHoveredOrActive
                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/40 font-semibold"
                      : "bg-white/5 text-gray-400 border-white/10"
                  }`}>
                    {stepItem.statusBadge}
                  </span>
                </div>

                {/* Step Title & Phase */}
                <div>
                  <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase block mb-1">
                    {stepItem.phase}
                  </span>
                  <h3 className="text-base sm:text-lg font-serif text-white font-medium leading-snug">
                    {stepItem.title}
                  </h3>
                </div>

                <p className="text-xs text-gray-300 font-light leading-relaxed">
                  {stepItem.description}
                </p>

                {/* Milestone Deliverables Pills */}
                <div className="pt-2 border-t border-white/10 space-y-1.5">
                  <span className="text-[9px] font-mono uppercase tracking-wider text-gray-400 block">
                    Core Output:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {stepItem.deliverables.map((d, dIdx) => (
                      <span key={dIdx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-gray-300 border border-white/5">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action trigger on card */}
              <div className="pt-4 mt-2 border-t border-white/10 relative z-10 flex items-center justify-between">
                <span className="text-[10px] font-mono text-gray-400 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-gold-400" />
                  {stepItem.timeline}
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAction?.(stepItem.step);
                  }}
                  className={`text-xs font-mono font-medium px-3 py-1.5 rounded flex items-center gap-1.5 transition-all cursor-pointer ${
                    isHoveredOrActive
                      ? `${themeStyles.buttonBg} font-bold shadow-md`
                      : "text-gray-300 hover:text-white bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <span>{actionButtonLabel}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
