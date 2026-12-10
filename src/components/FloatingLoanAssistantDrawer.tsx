import React, { useState, useRef, useEffect, FormEvent } from "react";
import { motion } from "motion/react";
import {
  MessageSquare,
  X,
  Send,
  Phone,
  Mail,
  RotateCcw,
  Loader2,
  Bot,
  User,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight
} from "lucide-react";
import {
  ASSISTANT_FOOTER_TEXT,
  ASSISTANT_STARTER_CHIPS,
  useLoanAssistant
} from "../context/LoanAssistantContext";
import {
  APPLY_URL,
  ContactContext,
  YONAS_PHONE_DISPLAY,
  YONAS_SMS_HREF,
  YONAS_TEL_HREF,
  buildMailtoHref,
  openMailtoLink
} from "../utils/contactRouting";
import { useFocusTrap } from "../hooks/useFocusTrap";

const BRAND_CREST_URL =
  "/assets/aistudio/938709426_122096595255581230_416705882974628180_n_709ff06a.jpg";

export interface FloatingLoanAssistantDrawerProps {
  onOpenContact: (ctx: ContactContext) => void;
  onClose: () => void;
}

export default function FloatingLoanAssistantDrawer({
  onOpenContact,
  onClose
}: FloatingLoanAssistantDrawerProps) {
  const {
    messages,
    isLoading,
    errorMessage,
    sendMessage,
    resetChat,
    getChatSummary,
    inferredEmail
  } = useLoanAssistant();

  const [inputText, setInputText] = useState("");
  const [showEmailCollector, setShowEmailCollector] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [emailSentConfirmation, setEmailSentConfirmation] = useState<string | null>(null);
  const threadRef = useRef<HTMLDivElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);

  useFocusTrap(true, drawerRef, onClose);

  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [messages, isLoading, showEmailCollector]);

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    const text = inputText;
    setInputText("");
    sendMessage(text);
  };

  const handleSendSummaryEmail = (e: FormEvent) => {
    e.preventDefault();
    const summary = getChatSummary();
    const href = buildMailtoHref({
      to: inferredEmail,
      subject: `Loan Assistant Conversation Summary — ${leadName.trim() || "Prospective Borrower"}`,
      name: leadName.trim() || undefined,
      phone: leadPhone.trim() || undefined,
      email: leadEmail.trim() || undefined,
      loanType: "AI Loan Assistant Conversation Follow-Up",
      chatSummary: summary || "Visitor requested follow-up from Yonas's AI Loan Assistant."
    });
    openMailtoLink(href);
    setEmailSentConfirmation(`Opened email draft to ${inferredEmail} with your chat summary.`);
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

  const renderMessageBody = (text: string) => {
    return (
      <div className="space-y-1.5 text-xs sm:text-[13px] leading-relaxed text-gray-200">
        {text.split("\n").map((line, i) => {
          const trimmed = line.trim();
          if (!trimmed) return <div key={i} className="h-0.5" />;
          if (trimmed.startsWith("### ") || trimmed.startsWith("#### ")) {
            return (
              <div key={i} className="font-serif font-bold text-gold-300 text-sm pt-1">
                {renderInlineBold(trimmed.replace(/^#{3,4}\s+/, ""))}
              </div>
            );
          }
          if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
            return (
              <div key={i} className="flex items-start gap-1.5 pl-1.5">
                <span className="text-gold-400 mt-0.5" aria-hidden="true">•</span>
                <span>{renderInlineBold(trimmed.replace(/^[*|-]\s+/, ""))}</span>
              </div>
            );
          }
          return <p key={i}>{renderInlineBold(trimmed)}</p>;
        })}
      </div>
    );
  };

  return (
    <motion.aside
      ref={drawerRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="floating-assistant-title"
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.96 }}
      transition={{ duration: 0.2 }}
      className="fixed bottom-20 md:bottom-6 right-3 sm:right-6 z-50 w-[calc(100vw-1.5rem)] max-w-[420px] max-h-[calc(100vh-7rem)] md:max-h-[640px] flex flex-col rounded-2xl bg-[#060E20] border border-gold-400/45 shadow-[0_24px_70px_rgba(0,0,0,0.85)] overflow-hidden"
    >
      {/* Header */}
      <div className="px-4 py-3 bg-gradient-to-r from-[#0C1838] via-[#081229] to-[#0C1838] border-b border-gold-400/25 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src={BRAND_CREST_URL}
            alt="Yonas Capital crest"
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-full object-cover border border-gold-400/50 shrink-0"
          />
          <div className="min-w-0">
            <h2
              id="floating-assistant-title"
              className="text-sm font-serif font-bold text-white truncate flex items-center gap-1.5"
            >
              <span>Yonas&apos;s Loan Assistant</span>
              <Sparkles className="w-3.5 h-3.5 text-gold-400 shrink-0" aria-hidden="true" />
            </h2>
            <div className="text-[11px] font-mono text-gold-300 truncate">
              300+ Wholesale Lenders · NMLS #2643979
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={resetChat}
            title="Start a new chat"
            aria-label="Start a new chat"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Loan Assistant"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 4 Starter Chips */}
      <div className="px-3 py-2 bg-[#040916] border-b border-white/10 flex flex-wrap gap-1.5 shrink-0">
        {ASSISTANT_STARTER_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            disabled={isLoading}
            onClick={() => sendMessage(chip)}
            className="px-3 py-1.5 min-h-[36px] rounded-full bg-white/[0.06] hover:bg-gold-500/20 border border-white/15 hover:border-gold-400/50 text-xs text-gray-200 hover:text-gold-200 transition-colors cursor-pointer disabled:opacity-50"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Message Thread */}
      <div
        ref={threadRef}
        className="flex-1 overflow-y-auto p-3.5 space-y-3.5 min-h-[220px]"
      >
        {messages.map((msg) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2 ${isUser ? "flex-row-reverse" : "flex-row"}`}
            >
              <div
                aria-hidden="true"
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                  isUser
                    ? "bg-amber-500/20 border-amber-400/40 text-amber-300"
                    : "bg-gold-500/20 border-gold-400/40 text-gold-300"
                }`}
              >
                {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>

              <div
                className={`max-w-[85%] rounded-2xl p-3 border space-y-2.5 ${
                  isUser
                    ? "bg-gradient-to-r from-amber-950/60 to-[#0E1C3D] border-gold-400/40 text-white"
                    : "bg-[#0A142B] border-white/10 text-gray-200"
                }`}
              >
                {renderMessageBody(msg.content)}

                {/* Inline Call / Text / Email Steering on Specific Answers */}
                {!isUser && msg.showContactSteering && (
                  <div className="pt-2.5 border-t border-white/10 space-y-2">
                    <div className="text-[11px] font-mono text-gold-300 uppercase tracking-wider font-semibold">
                      Talk with Yonas directly:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <a
                        href={APPLY_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 min-h-[44px] rounded-lg bg-gradient-to-r from-gold-300 via-gold-500 to-amber-600 hover:from-gold-200 hover:to-amber-500 text-navy-950 font-mono text-xs font-bold transition-colors"
                      >
                        <span>Apply now</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={YONAS_TEL_HREF}
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 min-h-[44px] rounded-lg bg-gold-500/20 hover:bg-gold-500/30 border border-gold-400/50 text-gold-200 font-mono text-xs font-bold transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-gold-400" aria-hidden="true" />
                        <span>Call {YONAS_PHONE_DISPLAY}</span>
                      </a>
                      <a
                        href={YONAS_SMS_HREF}
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 min-h-[44px] rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-200 font-mono text-xs font-semibold transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Text</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setEmailSentConfirmation(null);
                          setShowEmailCollector(true);
                        }}
                        className="inline-flex items-center justify-center gap-1 px-3 py-2 min-h-[44px] rounded-lg bg-white/5 hover:bg-gold-500/20 border border-gold-400/35 text-gold-200 font-mono text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Email Summary</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-2.5 text-xs font-mono text-gold-300 p-2.5 rounded-xl bg-[#0A142B] border border-gold-400/30"
          >
            <Loader2 className="w-4 h-4 animate-spin text-gold-400 shrink-0" aria-hidden="true" />
            <span>Reviewing 300+ lender options...</span>
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-rose-500/10 border border-rose-400/35 text-xs text-rose-200 space-y-2"
          >
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <a
                href={YONAS_TEL_HREF}
                className="inline-flex items-center justify-center gap-1 px-3 py-2 min-h-[44px] rounded-lg bg-gold-500 text-navy-950 font-mono text-xs font-bold"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Call {YONAS_PHONE_DISPLAY}</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  onOpenContact({
                    sourceLabel: "AI Loan Assistant Follow-Up",
                    chatSummary: getChatSummary()
                  })
                }
                className="inline-flex items-center justify-center gap-1 px-3 py-2 min-h-[44px] rounded-lg bg-white/10 text-white font-mono text-xs font-semibold cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Contact Yonas</span>
              </button>
            </div>
          </div>
        )}

        {emailSentConfirmation && (
          <div
            role="status"
            className="p-2.5 rounded-xl bg-emerald-500/12 border border-emerald-400/35 text-xs text-emerald-200 flex items-start gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{emailSentConfirmation}</span>
          </div>
        )}

        {/* Inline Email Summary Collector (Name, Phone, Email -> prefilled mailto) */}
        {showEmailCollector && (
          <form
            onSubmit={handleSendSummaryEmail}
            className="p-3 rounded-xl bg-[#040916] border border-gold-400/40 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono text-gold-300 font-semibold">
                Email Chat Summary to {inferredEmail}
              </span>
              <button
                type="button"
                onClick={() => setShowEmailCollector(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-gray-300 hover:text-white cursor-pointer"
                aria-label="Close email summary form"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <input
              type="text"
              required
              aria-label="Your Name"
              placeholder="Your Name"
              value={leadName}
              onChange={(e) => setLeadName(e.target.value)}
              className="w-full px-3 py-2.5 min-h-[44px] rounded-lg bg-[#0A142B] border border-white/15 focus:border-gold-400 text-xs text-white placeholder-gray-400 focus:outline-none"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="tel"
                required
                aria-label="Your Phone Number"
                placeholder="Phone"
                value={leadPhone}
                onChange={(e) => setLeadPhone(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[44px] rounded-lg bg-[#0A142B] border border-white/15 focus:border-gold-400 text-xs text-white placeholder-gray-400 focus:outline-none"
              />
              <input
                type="email"
                required
                aria-label="Your Email Address"
                placeholder="Email"
                value={leadEmail}
                onChange={(e) => setLeadEmail(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[44px] rounded-lg bg-[#0A142B] border border-white/15 focus:border-gold-400 text-xs text-white placeholder-gray-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 min-h-[44px] rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-mono text-xs font-bold transition-colors cursor-pointer"
            >
              Open Prefilled Email to Yonas
            </button>
            <p className="text-[11px] text-gray-300">
              Never include SSN, date of birth, or account numbers.
            </p>
          </form>
        )}
      </div>

      {/* Chat Input */}
      <form
        onSubmit={handleSend}
        className="p-3 bg-[#040916] border-t border-white/10 flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          aria-label="Ask Yonas's Loan Assistant a question"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask about any loan program or pre-approval..."
          className="flex-1 min-w-0 px-3 py-2.5 min-h-[44px] rounded-xl bg-[#0A142B] border border-white/15 focus:border-gold-400 text-xs text-white placeholder-gray-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={isLoading || !inputText.trim()}
          aria-label="Send message"
          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-gradient-to-r from-gold-400 to-amber-500 hover:from-gold-300 hover:to-amber-400 text-navy-950 transition-colors cursor-pointer disabled:opacity-50 shrink-0"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
        </button>
      </form>

      {/* Required Regulatory Footer Line */}
      <div className="px-3 py-2 bg-[#030712] border-t border-white/10 text-[11px] font-mono text-gray-300 text-center leading-snug shrink-0">
        {ASSISTANT_FOOTER_TEXT}
      </div>
    </motion.aside>
  );
}
