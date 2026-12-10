import React, { useState, useRef, useEffect } from "react";
import {
  MessageSquare,
  Send,
  Sparkles,
  ShieldCheck,
  Scale,
  Check,
  Plus,
  RotateCcw,
  User,
  Bot,
  ArrowRight,
  Target,
  Building2,
  Home,
  Hammer,
  Briefcase,
  UserCheck,
  Loader2,
  CheckCircle2,
  Zap
} from "lucide-react";
import { ALL_COMPARABLE_LOAN_PROGRAMS, LoanComparisonSpec } from "./CompareLoanPrograms";

export interface YonasLendingAdvisorChatProps {
  selectedCompareIds: string[];
  onToggleCompare: (programId: string) => void;
  onSetCompareIds: (programIds: string[]) => void;
  onAction: (serviceTag: string) => void;
}

interface AdvisorMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
  recommendedProgramIds?: string[];
  advisorRoleLabel?: string;
}

interface ClientGoalProfile {
  goal: string;
  creditTier: string;
  downPaymentTarget: string;
  docPreference: string;
}

const GOAL_OPTIONS = [
  { id: "Primary Home Purchase", label: "Buy a Primary Home", icon: Home },
  { id: "U.S. Veteran / Military (0% Down)", label: "U.S. Veteran / Military (VA)", icon: ShieldCheck },
  { id: "Real Estate Investment / Rental (DSCR / LLC)", label: "Investment / Rental Property", icon: Building2 },
  { id: "Self-Employed / Alternative Income", label: "Self-Employed / 1099 / Bank Stmt", icon: UserCheck },
  { id: "Construction, Renovation or Fix-and-Flip", label: "Build, Renovate or Fix & Flip", icon: Hammer },
  { id: "Commercial / SBA or Specialized (ITIN / Foreign / Recovery)", label: "SBA, ITIN, Global or Credit Recovery", icon: Briefcase }
];

const GUIDED_SCENARIO_PROMPTS = [
  {
    label: "First-Time / Low Down Payment",
    prompt:
      "I want to buy a primary residence with the lowest possible down payment and a credit score around 620–680. Should I choose FHA, Conventional, USDA, or VA?"
  },
  {
    label: "Self-Employed / No Tax Returns",
    prompt:
      "I'm self-employed with strong monthly business bank deposits, but high tax write-offs on my tax returns. Which Category 07 loan options fit my needs and goals best?"
  },
  {
    label: "Real Estate Investor / Close in LLC",
    prompt:
      "I want to acquire an investment rental property and close in an LLC without using personal tax returns or W-2s. How do DSCR, Investor NO DOC, and Cross-Collateral compare?"
  },
  {
    label: "Build or Renovate a Property",
    prompt:
      "We are deciding between building a new home from the ground up or buying a fixer-upper to renovate. Compare One-Time Close Construction, FHA 203(k), and Fix-and-Flip."
  },
  {
    label: "ITIN / Foreign National / Credit Recovery",
    prompt:
      "What loan programs do your 300+ wholesale lenders offer for ITIN taxpayers, Foreign Nationals, No-FICO borrowers, or buyers recovering from bankruptcy or foreclosure?"
  }
];

const ADVISOR_MODES = [
  {
    id: "general",
    label: "Executive Loan Advisor",
    sublabel: "Comprehensive Needs & Goals Match",
    badge: "Balanced Analysis"
  },
  {
    id: "fast",
    label: "Rapid Program Matcher",
    sublabel: "Fast Program Shortlist",
    badge: "Fast Response"
  },
  {
    id: "complex",
    label: "Investor & Non-QM Strategist",
    sublabel: "Deep Entity, DSCR & Portfolio Structuring",
    badge: "Deep Structuring"
  }
] as const;

export default function YonasLendingAdvisorChat({
  selectedCompareIds,
  onToggleCompare,
  onSetCompareIds,
  onAction
}: YonasLendingAdvisorChatProps) {
  const [advisorMode, setAdvisorMode] = useState<"general" | "fast" | "complex">("general");
  const [clientProfile, setClientProfile] = useState<ClientGoalProfile>({
    goal: "Primary Home Purchase",
    creditTier: "680–739 Good",
    downPaymentTarget: "Low Down Payment (0% – 5%)",
    docPreference: "Open to All Options"
  });

  const [messages, setMessages] = useState<AdvisorMessage[]>([
    {
      id: "welcome-advisor-msg",
      role: "model",
      content: `### Welcome to the **YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT** Loan Options Advisor

We finance with **over 300 wholesale lenders** across all **28 specialized loan programs** (Categories **01**, **03**, **05**, and **07**).

Tell me about **your financing goals, property type, approximate credit score, or income situation**—or select a quick goal profile above—and I will recommend the best loan options tailored to your needs and let you compare them side-by-side.`,
      timestamp: "Live Desk Ready",
      recommendedProgramIds: ["va-loan", "fha-loan", "conventional-loan", "dscr-loan"],
      advisorRoleLabel: "Executive Loan Options Advisor • NMLS #2643979"
    }
  ]);

  const [inputText, setInputText] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const threadContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (threadContainerRef.current) {
      threadContainerRef.current.scrollTop = threadContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const sendAdvisorMessage = async (textToSend?: string, overrideProfile?: ClientGoalProfile) => {
    const activeProfile = overrideProfile || clientProfile;
    const messageContent = (textToSend ?? inputText).trim();
    if (!messageContent || isLoading) return;

    const userMsg: AdvisorMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: messageContent,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    if (!textToSend) {
      setInputText("");
    }
    setIsLoading(true);

    try {
      const response = await fetch("/api/lending-advisor-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({
            role: m.role,
            content: m.content
          })),
          clientProfile: activeProfile,
          advisorMode
        })
      });

      const data = await response.json();
      const roleObj = ADVISOR_MODES.find((m) => m.id === advisorMode) || ADVISOR_MODES[0];

      const modelMsg: AdvisorMessage = {
        id: `model-${Date.now()}`,
        role: "model",
        content:
          data.reply ||
          "I have reviewed our 300+ lender catalog for your goals. Please review the recommended programs below.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        recommendedProgramIds: Array.isArray(data.recommendedProgramIds)
          ? data.recommendedProgramIds
          : ["fha-loan", "conventional-loan", "dscr-loan"],
        advisorRoleLabel: `${roleObj.label} • NMLS #2643979`
      };

      setMessages((prev) => [...prev, modelMsg]);
    } catch {
      const fallbackMsg: AdvisorMessage = {
        id: `model-${Date.now()}`,
        role: "model",
        content: `### Recommended Loan Options Based on Your Goals

Based on your profile (**${activeProfile.goal}** • **${activeProfile.creditTier}** • **${activeProfile.downPaymentTarget}**), we recommend comparing the following wholesale programs from our **300+ lender network**. Click **Compare Recommended Side-by-Side** below to inspect their exact underwriting rules.`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        recommendedProgramIds: ["va-loan", "fha-loan", "conventional-loan", "dscr-loan"],
        advisorRoleLabel: "Executive Loan Options Advisor • NMLS #2643979"
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProfileRecommendClick = () => {
    const prompt = `Based on my needs and goals profile — Primary Goal: ${clientProfile.goal}, Estimated Credit Tier: ${clientProfile.creditTier}, Down Payment / Equity Preference: ${clientProfile.downPaymentTarget}, and Income Documentation Preference: ${clientProfile.docPreference} — what are the best 3 to 4 loan options for me from your 300+ lenders and how do they compare?`;
    sendAdvisorMessage(prompt, clientProfile);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: "welcome-advisor-msg",
        role: "model",
        content: `### Welcome to the **YONAS GLOBAL LENDING AND CAPITAL MANAGEMENT** Loan Options Advisor

We finance with **over 300 wholesale lenders** across all **28 specialized loan programs** (Categories **01**, **03**, **05**, and **07**).

Tell me about **your financing goals, property type, approximate credit score, or income situation**—or select a quick goal profile above—and I will recommend the best loan options tailored to your needs and let you compare them side-by-side.`,
        timestamp: "Live Desk Ready",
        recommendedProgramIds: ["va-loan", "fha-loan", "conventional-loan", "dscr-loan"],
        advisorRoleLabel: "Executive Loan Options Advisor • NMLS #2643979"
      }
    ]);
  };

  // Simple formatted markdown renderer for advisor messages
  const renderFormattedContent = (text: string) => {
    const lines = text.split("\n");
    return (
      <div className="space-y-2 text-xs sm:text-sm leading-relaxed text-gray-200">
        {lines.map((line, idx) => {
          const trimmed = line.trim();
          if (!trimmed) return <div key={idx} className="h-1" />;

          if (trimmed.startsWith("### ")) {
            return (
              <h4
                key={idx}
                className="text-sm sm:text-base font-serif font-bold text-gold-300 pt-1"
              >
                {renderInlineBold(trimmed.replace(/^###\s+/, ""))}
              </h4>
            );
          }

          if (trimmed.startsWith("#### ")) {
            return (
              <h5
                key={idx}
                className="text-xs sm:text-sm font-serif font-bold text-white pt-1"
              >
                {renderInlineBold(trimmed.replace(/^####\s+/, ""))}
              </h5>
            );
          }

          if (/^\d+\.\s+/.test(trimmed)) {
            return (
              <div
                key={idx}
                className="font-semibold text-white pl-1 pt-1 flex items-start gap-2"
              >
                <span className="text-gold-400 font-mono text-xs mt-0.5">
                  {trimmed.match(/^\d+\./)?.[0]}
                </span>
                <span>{renderInlineBold(trimmed.replace(/^\d+\.\s+/, ""))}</span>
              </div>
            );
          }

          if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
            return (
              <div key={idx} className="flex items-start gap-2 pl-3 text-gray-300">
                <span className="text-emerald-400 mt-1">•</span>
                <span>{renderInlineBold(trimmed.replace(/^[*|-]\s+/, ""))}</span>
              </div>
            );
          }

          return <p key={idx}>{renderInlineBold(trimmed)}</p>;
        })}
      </div>
    );
  };

  const renderInlineBold = (str: string) => {
    const parts = str.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="text-white font-semibold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={i}>{part}</React.Fragment>;
    });
  };

  return (
    <div
      id="lending-advisor-chat"
      className="rounded-3xl bg-gradient-to-b from-[#0C1838] via-[#070F24] to-[#040814] border-2 border-gold-400/55 p-6 sm:p-8 lg:p-10 shadow-[0_0_70px_rgba(212,175,55,0.18)] relative overflow-hidden space-y-8"
    >
      {/* Ambient Background Glows */}
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-gold-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/15 border border-gold-400/40 text-gold-300 text-xs font-mono uppercase tracking-widest font-bold">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>Personalized Loan Discovery &amp; Decision Concierge • 300+ Wholesale Lenders</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight">
            Find the Best Loan Options for Your Needs &amp; Goals
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
            Describe your goals or select your borrower profile below. Our interactive Lending Advisor analyzes all 28 loan programs across Categories 01, 03, 05, and 07 to recommend your strongest financing options and compare them side-by-side.
          </p>
        </div>

        {/* Advisor Specialist Role Selector */}
        <div className="flex flex-wrap items-center gap-2 self-start lg:self-center">
          {ADVISOR_MODES.map((mode) => {
            const isActive = advisorMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setAdvisorMode(mode.id)}
                className={`px-3.5 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-gold-500 to-amber-500 text-navy-950 border-gold-300 font-bold shadow-lg shadow-gold-500/20"
                    : "bg-black/45 text-gray-300 hover:text-white border-white/10"
                }`}
              >
                <div className="text-xs font-mono font-bold flex items-center gap-1.5">
                  <Zap className="w-3 h-3" />
                  <span>{mode.label}</span>
                </div>
                <div
                  className={`text-[10px] ${
                    isActive ? "text-navy-950/80" : "text-gray-400"
                  }`}
                >
                  {mode.sublabel}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Layout Grid: Left Needs & Goals Builder (4 Cols) + Right Multi-Turn Chat Thread (8 Cols) */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (4 Cols): CLIENT NEEDS & GOALS QUICK MATCHER */}
        <div className="lg:col-span-4 bg-black/50 rounded-2xl border border-white/10 p-5 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-gold-400" />
              <h3 className="text-sm font-serif font-bold text-white">
                Your Needs &amp; Goals Profile
              </h3>
            </div>
            <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-400/30 px-2 py-0.5 rounded-full">
              Instant Match
            </span>
          </div>

          {/* 1. Primary Financing Goal */}
          <div className="space-y-2">
            <label className="text-[11px] font-mono uppercase tracking-wider text-gold-400 font-bold block">
              1. Primary Financing Goal
            </label>
            <div className="grid grid-cols-1 gap-1.5">
              {GOAL_OPTIONS.map((item) => {
                const Icon = item.icon;
                const isSelected = clientProfile.goal === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setClientProfile((prev) => ({ ...prev, goal: item.id }))
                    }
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                      isSelected
                        ? "bg-gold-500/20 border-gold-400 text-white font-semibold"
                        : "bg-white/[0.03] border-white/10 text-gray-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? "text-gold-300" : "text-gray-400"
                      }`}
                    />
                    <span className="text-xs truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Credit Score Tier */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-wider text-gold-400 font-bold block">
              2. Approximate Credit Profile
            </label>
            <select
              value={clientProfile.creditTier}
              onChange={(e) =>
                setClientProfile((prev) => ({ ...prev, creditTier: e.target.value }))
              }
              className="w-full px-3 py-2 rounded-xl bg-[#040814] border border-white/15 focus:border-gold-400 text-xs text-white focus:outline-none cursor-pointer"
            >
              <option value="740+ Excellent">740+ Excellent (Tier-1 Pricing)</option>
              <option value="680–739 Good">680–739 Good (Broad Wholesale Access)</option>
              <option value="620–679 Fair">620–679 Fair (Gov, DSCR &amp; Non-QM)</option>
              <option value="580–619 Flexible">580–619 Flexible (VA, FHA, 203k &amp; Non-QM)</option>
              <option value="500–579 / Credit Recovery">500–579 or Recent Bankruptcy / Foreclosure</option>
              <option value="No FICO / International / ITIN">No FICO / ITIN / Foreign National</option>
            </select>
          </div>

          {/* 3. Down Payment / Equity Priority */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-wider text-gold-400 font-bold block">
              3. Down Payment / Equity Priority
            </label>
            <select
              value={clientProfile.downPaymentTarget}
              onChange={(e) =>
                setClientProfile((prev) => ({
                  ...prev,
                  downPaymentTarget: e.target.value
                }))
              }
              className="w-full px-3 py-2 rounded-xl bg-[#040814] border border-white/15 focus:border-gold-400 text-xs text-white focus:outline-none cursor-pointer"
            >
              <option value="0% Down Payment (VA / USDA)">0% Down Payment (VA / USDA)</option>
              <option value="Low Down Payment (3% – 3.5%)">Low Down Payment (3% – 3.5% FHA/Conv)</option>
              <option value="10% – 15% Down (No PMI Non-QM / SBA)">10% – 15% Down (Low Equity / No PMI Tracks)</option>
              <option value="20%+ Down Payment (Maximum Rate Leverage)">20%+ Down Payment (Maximum Rate Leverage)</option>
              <option value="Use Existing Portfolio Equity (Cross-Collateral)">Use Existing Property Equity (Cross-Collateral)</option>
            </select>
          </div>

          {/* 4. Income & Documentation Preference */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-wider text-gold-400 font-bold block">
              4. Documentation Preference
            </label>
            <select
              value={clientProfile.docPreference}
              onChange={(e) =>
                setClientProfile((prev) => ({
                  ...prev,
                  docPreference: e.target.value
                }))
              }
              className="w-full px-3 py-2 rounded-xl bg-[#040814] border border-white/15 focus:border-gold-400 text-xs text-white focus:outline-none cursor-pointer"
            >
              <option value="Open to All Options">Open to All Options</option>
              <option value="Standard W-2 / Tax Returns">Standard W-2 / Full Tax Returns</option>
              <option value="12–24 Month Bank Statements (No Tax Returns)">12–24 Mo. Bank Statements (No Tax Returns)</option>
              <option value="Property Rental Cash Flow Only (DSCR)">Property Rental Cash Flow Only (DSCR)</option>
              <option value="NO DOC / No Income / Asset Depletion / No Ratio">NO DOC / No Income / Asset Depletion</option>
            </select>
          </div>

          <button
            type="button"
            onClick={handleProfileRecommendClick}
            disabled={isLoading}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-gold-500 via-amber-400 to-gold-500 hover:from-gold-400 hover:to-amber-300 text-navy-950 font-mono text-xs font-black uppercase tracking-wider transition-all shadow-lg shadow-gold-500/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            <span>Match Best Loan Options for My Goals</span>
          </button>
        </div>

        {/* RIGHT COLUMN (8 Cols): MULTI-TURN SCROLLABLE CHAT INTERFACE */}
        <div className="lg:col-span-8 bg-[#040917]/95 rounded-2xl border border-gold-400/35 shadow-2xl flex flex-col overflow-hidden">
          {/* Chat Top Bar */}
          <div className="p-4 bg-gradient-to-r from-[#0C1838] via-[#09122A] to-[#0C1838] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gold-500/20 border border-gold-400/40 flex items-center justify-center text-gold-300">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-serif font-bold text-white flex items-center gap-2">
                  <span>Yonas Global Lending Advisor</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 font-mono text-[10px]">
                    ● Multi-Turn Active
                  </span>
                </div>
                <div className="text-[10px] font-mono text-gray-400">
                  300+ Wholesale Lenders • Categories 01, 03, 05 &amp; 07 • NMLS ID: 2643979
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="#compare-loan-programs"
                className="px-3 py-1.5 rounded-lg bg-gold-500/15 hover:bg-gold-500/25 border border-gold-400/40 text-gold-300 font-mono text-[10px] font-bold flex items-center gap-1.5 transition-all"
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Compare Matrix ({selectedCompareIds.length})</span>
              </a>
              <button
                type="button"
                onClick={handleResetChat}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/10 transition-colors cursor-pointer"
                title="Reset Conversation"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Guided Scenario Starter Prompts */}
          <div className="px-4 py-2.5 bg-black/50 border-b border-white/10 flex items-center gap-2 overflow-x-auto">
            <span className="text-[10px] font-mono uppercase tracking-wider text-gold-400 font-bold shrink-0">
              Ask About:
            </span>
            {GUIDED_SCENARIO_PROMPTS.map((item, i) => (
              <button
                key={i}
                type="button"
                onClick={() => sendAdvisorMessage(item.prompt)}
                disabled={isLoading}
                className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-gold-500/20 text-gray-300 hover:text-gold-300 border border-white/10 hover:border-gold-400/40 font-mono text-[10px] shrink-0 transition-all cursor-pointer disabled:opacity-50"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Scrollable Message History Thread */}
          <div
            ref={threadContainerRef}
            className="p-4 sm:p-6 space-y-5 h-[460px] overflow-y-auto scroll-smooth"
          >
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              const matchedSpecs: LoanComparisonSpec[] = (msg.recommendedProgramIds || [])
                .map((id) => ALL_COMPARABLE_LOAN_PROGRAMS.find((p) => p.id === id))
                .filter((p): p is LoanComparisonSpec => Boolean(p));

              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    isUser ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border ${
                      isUser
                        ? "bg-amber-500/20 border-amber-400/40 text-amber-300"
                        : "bg-gold-500/20 border-gold-400/40 text-gold-300"
                    }`}
                  >
                    {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`max-w-[88%] rounded-2xl p-4 space-y-4 border ${
                      isUser
                        ? "bg-gradient-to-r from-amber-950/60 to-[#0E1C3D] border-gold-400/40 text-white"
                        : "bg-gradient-to-b from-[#0A142E] to-[#050A18] border-white/10 text-gray-200 shadow-lg"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 text-[10px] font-mono text-gray-400 border-b border-white/5 pb-1.5">
                      <span className="text-gold-300 font-semibold">
                        {isUser ? "Prospective Borrower" : msg.advisorRoleLabel || "Yonas Lending Advisor"}
                      </span>
                      <span>{msg.timestamp}</span>
                    </div>

                    {renderFormattedContent(msg.content)}

                    {/* Interactive Recommended Loan Program Cards inside Assistant Response */}
                    {!isUser && matchedSpecs.length > 0 && (
                      <div className="pt-3 border-t border-white/10 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300 font-bold flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Recommended Programs Tailored to Your Goals ({matchedSpecs.length})</span>
                          </span>

                          {matchedSpecs.length >= 2 && (
                            <a
                              href="#compare-loan-programs"
                              onClick={() =>
                                onSetCompareIds(matchedSpecs.map((s) => s.id))
                              }
                              className="px-2.5 py-1 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-mono text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1 transition-all shadow"
                            >
                              <Scale className="w-3 h-3" />
                              <span>Compare These {matchedSpecs.length} Side-by-Side ↓</span>
                            </a>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {matchedSpecs.map((spec) => {
                            const isComparing = selectedCompareIds.includes(spec.id);
                            return (
                              <div
                                key={spec.id}
                                className={`p-3 rounded-xl border transition-all flex flex-col justify-between gap-2.5 ${
                                  isComparing
                                    ? "bg-gold-500/10 border-gold-400/70"
                                    : "bg-black/45 border-white/10 hover:border-gold-400/40"
                                }`}
                              >
                                <div>
                                  <div className="flex items-center justify-between gap-1.5">
                                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-white/5 text-gold-300 border border-white/10">
                                      Cat {spec.categoryCode}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => onToggleCompare(spec.id)}
                                      className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold flex items-center gap-1 cursor-pointer border ${
                                        isComparing
                                          ? "bg-gold-500 text-navy-950 border-gold-300"
                                          : "bg-white/5 hover:bg-gold-500/20 text-gray-300 border-white/15"
                                      }`}
                                    >
                                      {isComparing ? (
                                        <>
                                          <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                                          <span>Comparing</span>
                                        </>
                                      ) : (
                                        <>
                                          <Plus className="w-2.5 h-2.5" />
                                          <span>Compare</span>
                                        </>
                                      )}
                                    </button>
                                  </div>

                                  <div className="text-xs font-serif font-bold text-white mt-1.5">
                                    {spec.name}
                                  </div>
                                  <div className="text-[10px] text-gray-300 line-clamp-2 mt-0.5">
                                    {spec.bestFor}
                                  </div>
                                  <div className="text-[10px] font-mono text-emerald-300 mt-1">
                                    {spec.downPaymentLtv} • {spec.minCreditScore}
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() =>
                                    onAction(
                                      `Lending Advisor Match — ${spec.name} (${spec.categoryName})`
                                    )
                                  }
                                  className="w-full py-1.5 px-2.5 rounded-lg bg-white/5 hover:bg-gold-500 text-gold-300 hover:text-navy-950 border border-gold-400/30 font-mono text-[10px] font-bold transition-all flex items-center justify-between cursor-pointer"
                                >
                                  <span className="truncate">
                                    {spec.ctaText.replace(/\s*→$/, "")}
                                  </span>
                                  <ArrowRight className="w-3 h-3 shrink-0" />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-center gap-3 text-xs font-mono text-gold-300 p-3 rounded-xl bg-black/40 border border-gold-400/30 max-w-md">
                <Loader2 className="w-4 h-4 animate-spin text-gold-400 shrink-0" />
                <span>
                  Analyzing 300+ wholesale lender guidelines &amp; matching best programs for your goals...
                </span>
              </div>
            )}
          </div>

          {/* Chat Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendAdvisorMessage();
            }}
            className="p-4 bg-black/60 border-t border-white/10 flex items-center gap-2.5"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Describe your scenario, goals, property type, credit score, or ask to compare loan options..."
              className="flex-1 px-4 py-3 rounded-xl bg-[#040814] border border-white/15 focus:border-gold-400 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={isLoading || !inputText.trim()}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 shrink-0 shadow-lg shadow-gold-500/20"
            >
              <span>Ask Advisor</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
