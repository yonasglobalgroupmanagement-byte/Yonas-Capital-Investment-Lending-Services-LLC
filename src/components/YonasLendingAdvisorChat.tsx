import React, { useState, useRef, useEffect, FormEvent } from "react";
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
  Zap,
  Phone,
  Mail,
  AlertCircle,
  X,
  ArrowUpRight
} from "lucide-react";
import { ALL_COMPARABLE_LOAN_PROGRAMS, LoanComparisonSpec } from "./CompareLoanPrograms";
import {
  ASSISTANT_FOOTER_TEXT,
  ASSISTANT_STARTER_CHIPS,
  useLoanAssistant
} from "../context/LoanAssistantContext";
import {
  APPLY_URL,
  YONAS_PHONE_DISPLAY,
  YONAS_SMS_HREF,
  YONAS_TEL_HREF,
  buildMailtoHref,
  openMailtoLink
} from "../utils/contactRouting";

export interface YonasLendingAdvisorChatProps {
  selectedCompareIds: string[];
  onToggleCompare: (programId: string) => void;
  onSetCompareIds: (programIds: string[]) => void;
  onAction: (serviceTag: string) => void;
}

const GOAL_OPTIONS = [
  { id: "Primary Home Purchase", label: "Buy a Primary Home", icon: Home },
  { id: "U.S. Veteran / Military (0% Down)", label: "U.S. Veteran / Military (VA)", icon: ShieldCheck },
  { id: "Real Estate Investment / Rental (DSCR / LLC)", label: "Investment / Rental Property", icon: Building2 },
  { id: "Self-Employed / Alternative Income", label: "Self-Employed / 1099 / Bank Stmt", icon: UserCheck },
  { id: "Construction, Renovation or Fix-and-Flip", label: "Build, Renovate or Fix & Flip", icon: Hammer },
  { id: "Commercial / SBA or Specialized (ITIN / Foreign / Recovery)", label: "SBA, ITIN, Global or Credit Recovery", icon: Briefcase }
];

const ADVISOR_MODES = [
  {
    id: "general",
    label: "Executive Loan Advisor",
    sublabel: "Plain-Language Guidance"
  },
  {
    id: "fast",
    label: "Rapid Program Matcher",
    sublabel: "Concise Shortlist"
  },
  {
    id: "complex",
    label: "Investor & Non-QM Strategist",
    sublabel: "Entity, DSCR & Portfolio"
  }
] as const;

export default function YonasLendingAdvisorChat({
  selectedCompareIds,
  onToggleCompare,
  onSetCompareIds,
  onAction
}: YonasLendingAdvisorChatProps) {
  const {
    messages,
    isLoading,
    errorMessage,
    advisorMode,
    setAdvisorMode,
    clientProfile,
    setClientProfile,
    sendMessage,
    resetChat,
    getChatSummary,
    inferredEmail
  } = useLoanAssistant();

  const [inputText, setInputText] = useState<string>("");
  const [showEmailCollector, setShowEmailCollector] = useState<boolean>(false);
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [emailSentNotice, setEmailSentNotice] = useState<string | null>(null);
  const threadContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (threadContainerRef.current) {
      threadContainerRef.current.scrollTop = threadContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading, showEmailCollector]);

  const handleProfileRecommendClick = () => {
    const prompt = `Based on my profile — Goal: ${clientProfile.goal}, Estimated Credit: ${clientProfile.creditTier}, Down Payment: ${clientProfile.downPaymentTarget}, Income Documentation: ${clientProfile.docPreference} — which 2 to 3 loan programs are worth discussing with Yonas and why?`;
    sendMessage(prompt, clientProfile);
  };

  const handleSendSummaryEmail = (e: FormEvent) => {
    e.preventDefault();
    const href = buildMailtoHref({
      to: inferredEmail,
      subject: `Loan Assistant Conversation Summary — ${leadName.trim() || "Prospective Borrower"}`,
      name: leadName.trim() || undefined,
      phone: leadPhone.trim() || undefined,
      email: leadEmail.trim() || undefined,
      loanType: clientProfile.goal,
      creditRange: clientProfile.creditTier,
      chatSummary: getChatSummary()
    });
    openMailtoLink(href);
    setEmailSentNotice(`Opened prefilled email to ${inferredEmail} with your conversation summary.`);
    setShowEmailCollector(false);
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
              <h5 key={idx} className="text-xs sm:text-sm font-serif font-bold text-white pt-1">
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
            <span>Yonas&apos;s AI Loan Assistant • 300+ Wholesale Lenders</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight">
            Find the Best Loan Options for Your Needs &amp; Goals
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
            Connected live with the floating Loan Assistant. Ask plain-language questions about any loan program, pre-approval steps, or documents needed, and send your summary straight to Yonas.
          </p>
        </div>

        {/* Advisor Mode Selector */}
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
                <div className={`text-[10px] ${isActive ? "text-navy-950/80" : "text-gray-400"}`}>
                  {mode.sublabel}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Layout Grid */}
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
              Synced Live
            </span>
          </div>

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
                    onClick={() => setClientProfile((prev) => ({ ...prev, goal: item.id }))}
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

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-wider text-gold-400 font-bold block">
              2. Estimated Credit Range
            </label>
            <select
              value={clientProfile.creditTier}
              onChange={(e) =>
                setClientProfile((prev) => ({ ...prev, creditTier: e.target.value }))
              }
              className="w-full px-3 py-2 rounded-xl bg-[#040814] border border-white/15 focus:border-gold-400 text-xs text-white focus:outline-none cursor-pointer"
            >
              <option value="740+ Excellent">740+ Excellent</option>
              <option value="680–739 Good">680–739 Good</option>
              <option value="620–679 Fair">620–679 Fair</option>
              <option value="580–619 Flexible">580–619 Flexible</option>
              <option value="500–579 / Credit Recovery">500–579 or Recent Bankruptcy / Foreclosure</option>
              <option value="No FICO / International / ITIN">No FICO / ITIN / Foreign National</option>
            </select>
          </div>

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
              <option value="10% – 15% Down">10% – 15% Down</option>
              <option value="20%+ Down Payment">20%+ Down Payment</option>
              <option value="Use Existing Property Equity">Use Existing Property Equity (HELOC / Cross-Collateral)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-wider text-gold-400 font-bold block">
              4. How Income Is Earned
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
              <option value="Standard W-2 / Full Tax Returns">W-2 Employee / Full Tax Returns</option>
              <option value="Self-Employed / 12–24 Mo. Bank Statements">Self-Employed / Bank Statements / 1099</option>
              <option value="Property Rental Cash Flow Only (DSCR)">Rental Property Cash Flow (DSCR)</option>
              <option value="Liquid Assets / Asset Depletion / No Ratio">Liquid Assets / Asset Depletion / No Ratio</option>
            </select>
          </div>

          <button
            type="button"
            onClick={handleProfileRecommendClick}
            disabled={isLoading}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-gold-500 via-amber-400 to-gold-500 hover:from-gold-400 hover:to-amber-300 text-navy-950 font-mono text-xs font-black uppercase tracking-wider transition-all shadow-lg shadow-gold-500/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            <span>Match Best Loan Options</span>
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
                <div className="text-xs sm:text-sm font-serif font-bold text-white">
                  Ask Yonas&apos;s Loan Assistant
                </div>
                <div className="text-[10px] font-mono text-gray-400">
                  300+ Wholesale Lenders • NMLS #2643979 • NEXA Lending LLC NMLS #1660690
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="#compare-loan-programs"
                className="px-3 py-1.5 rounded-lg bg-gold-500/15 hover:bg-gold-500/25 border border-gold-400/40 text-gold-300 font-mono text-[10px] font-bold flex items-center gap-1.5 transition-all"
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Compare ({selectedCompareIds.length})</span>
              </a>
              <button
                type="button"
                onClick={resetChat}
                aria-label="Reset conversation"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/15 transition-colors cursor-pointer"
                title="Reset Conversation"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 4 Required Starter Chips */}
          <div className="px-4 py-2.5 bg-black/50 border-b border-white/10 flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-gold-400 font-bold shrink-0">
              Quick Start:
            </span>
            {ASSISTANT_STARTER_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => sendMessage(chip)}
                disabled={isLoading}
                className="px-3 py-1 rounded-full bg-white/5 hover:bg-gold-500/20 text-gray-200 hover:text-gold-200 border border-white/10 hover:border-gold-400/40 text-xs transition-all cursor-pointer disabled:opacity-50"
              >
                {chip}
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
                  className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
                >
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border ${
                      isUser
                        ? "bg-amber-500/20 border-amber-400/40 text-amber-300"
                        : "bg-gold-500/20 border-gold-400/40 text-gold-300"
                    }`}
                  >
                    {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>

                  <div
                    className={`max-w-[88%] rounded-2xl p-4 space-y-4 border ${
                      isUser
                        ? "bg-gradient-to-r from-amber-950/60 to-[#0E1C3D] border-gold-400/40 text-white"
                        : "bg-gradient-to-b from-[#0A142E] to-[#050A18] border-white/10 text-gray-200 shadow-lg"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 text-[10px] font-mono text-gray-400 border-b border-white/5 pb-1.5">
                      <span className="text-gold-300 font-semibold">
                        {isUser ? "You" : msg.advisorRoleLabel || "Yonas's AI Loan Assistant"}
                      </span>
                      <span>{msg.timestamp}</span>
                    </div>

                    {renderFormattedContent(msg.content)}

                    {/* Recommended Loan Program Cards */}
                    {!isUser && matchedSpecs.length > 0 && (
                      <div className="pt-3 border-t border-white/10 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300 font-bold flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Programs Worth Discussing ({matchedSpecs.length})</span>
                          </span>

                          {matchedSpecs.length >= 2 && (
                            <a
                              href="#compare-loan-programs"
                              onClick={() => onSetCompareIds(matchedSpecs.map((s) => s.id))}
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
                                      `Loan Assistant Match — ${spec.name} (${spec.categoryName})`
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

                    {/* Inline Apply / Call / Text / Email Steering inside Chat */}
                    {!isUser && msg.showContactSteering && (
                      <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-2">
                        <a
                          href={APPLY_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-lg bg-gradient-to-r from-gold-300 via-gold-500 to-amber-600 hover:from-gold-200 hover:to-amber-500 text-navy-950 font-mono text-[11px] font-bold transition-colors"
                        >
                          <span>Apply now</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                        <a
                          href={YONAS_TEL_HREF}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-lg bg-gold-500/20 hover:bg-gold-500/30 border border-gold-400/50 text-gold-200 font-mono text-[11px] font-bold transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5 text-gold-400" aria-hidden="true" />
                          <span>Call {YONAS_PHONE_DISPLAY}</span>
                        </a>
                        <a
                          href={YONAS_SMS_HREF}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-200 font-mono text-[11px] font-semibold transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Text Yonas</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setEmailSentNotice(null);
                            setShowEmailCollector(true);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-lg bg-white/5 hover:bg-gold-500/20 border border-gold-400/35 text-gold-200 font-mono text-[11px] font-semibold transition-colors cursor-pointer"
                        >
                          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Email Chat Summary to Yonas</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-center gap-3 text-xs font-mono text-gold-300 p-3 rounded-xl bg-black/40 border border-gold-400/30 max-w-md">
                <Loader2 className="w-4 h-4 animate-spin text-gold-400 shrink-0" />
                <span>Reviewing 300+ wholesale lender guidelines...</span>
              </div>
            )}

            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-400/35 text-xs text-rose-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
                <a
                  href={YONAS_TEL_HREF}
                  className="px-3 py-1.5 rounded-lg bg-gold-500 text-navy-950 font-mono text-[11px] font-bold"
                >
                  Call {YONAS_PHONE_DISPLAY}
                </a>
              </div>
            )}

            {emailSentNotice && (
              <div className="p-3 rounded-xl bg-emerald-500/12 border border-emerald-400/35 text-xs text-emerald-200 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{emailSentNotice}</span>
              </div>
            )}

            {showEmailCollector && (
              <form
                onSubmit={handleSendSummaryEmail}
                className="p-4 rounded-xl bg-[#071124] border border-gold-400/40 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="text-xs font-mono text-gold-300 font-semibold">
                    Send Conversation Summary to {inferredEmail}
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowEmailCollector(false)}
                    className="text-gray-400 hover:text-white cursor-pointer"
                    aria-label="Close summary email form"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    className="px-3 py-2 rounded-lg bg-[#040916] border border-white/15 focus:border-gold-400 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    className="px-3 py-2 rounded-lg bg-[#040916] border border-white/15 focus:border-gold-400 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    className="px-3 py-2 rounded-lg bg-[#040916] border border-white/15 focus:border-gold-400 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] text-gray-400">
                    Opens your email app with a summary of this chat. Never include SSN or DOB.
                  </span>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-mono text-xs font-bold transition-colors cursor-pointer"
                  >
                    Open Prefilled Email
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Chat Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!inputText.trim() || isLoading) return;
              const txt = inputText;
              setInputText("");
              sendMessage(txt);
            }}
            className="p-4 bg-black/60 border-t border-white/10 flex items-center gap-2.5"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about any loan program, pre-approval steps, or how programs compare..."
              className="flex-1 px-4 py-3 rounded-xl bg-[#040814] border border-white/15 focus:border-gold-400 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={isLoading || !inputText.trim()}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-400 hover:to-amber-400 text-navy-950 font-mono text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 shrink-0 shadow-lg shadow-gold-500/20"
            >
              <span>Ask Assistant</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Required AI Assistant Footer Disclosure */}
          <div className="px-4 py-2.5 bg-[#030712] border-t border-white/5 text-[11px] font-mono text-gray-400 text-center">
            {ASSISTANT_FOOTER_TEXT}
          </div>
        </div>
      </div>
    </div>
  );
}
