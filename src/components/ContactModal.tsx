import React, { useState, useEffect, useRef, FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  X,
  Phone,
  MessageSquare,
  Mail,
  Send,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight
} from "lucide-react";
import {
  APPLY_URL,
  BUSINESS_COMMERCIAL_EMAIL,
  ContactContext,
  ContactGoalKey,
  GOAL_LABELS,
  HOME_LOANS_EMAIL,
  INQUIRY_URL,
  YONAS_PHONE_DISPLAY,
  YONAS_SMS_HREF,
  YONAS_TEL_HREF,
  buildMailtoHref,
  formatLoanAmountDisplay,
  inferGoalFromContext,
  openMailtoLink,
  resolveRecipientEmail
} from "../utils/contactRouting";
import { useFocusTrap } from "../hooks/useFocusTrap";

const BRAND_CREST_URL =
  "/assets/aistudio/938709426_122096595255581230_416705882974628180_n_709ff06a.jpg";

const CREDIT_RANGES = [
  "740+ (Excellent)",
  "680–739 (Good)",
  "620–679 (Fair)",
  "580–619 (Flexible)",
  "Below 580",
  "No FICO / Alternative Credit"
];

const US_STATES = [
  "SC (South Carolina)",
  "Another state (licensing pending January 2027)",
  "Business or commercial loan, any state"
];

export interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  context: ContactContext;
}

export default function ContactModal({ isOpen, onClose, context }: ContactModalProps) {
  const isPreApproval = context.mode === "preapproval";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState<ContactGoalKey>("buy");
  const [creditRange, setCreditRange] = useState("680–739 (Good)");
  const [loanAmount, setLoanAmount] = useState("");
  const [propertyState, setPropertyState] = useState("SC (South Carolina)");
  const [notes, setNotes] = useState("");
  const [emailOpenedNotice, setEmailOpenedNotice] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap(isOpen, dialogRef, onClose);

  useEffect(() => {
    if (!isOpen) return;
    setEmailOpenedNotice(null);
    setGoal(inferGoalFromContext(context));
    if (context.creditRange) {
      setCreditRange(context.creditRange);
    }
    if (context.loanAmount !== undefined && context.loanAmount !== "") {
      setLoanAmount(formatLoanAmountDisplay(context.loanAmount));
    }
    if (context.state) {
      setPropertyState(context.state);
    }
    if (context.extraNotes) {
      setNotes(context.extraNotes);
    } else {
      setNotes("");
    }
  }, [isOpen, context]);

  // Pre-approval CTA always routes to ymengistu@nexalending.com as requested;
  // otherwise dynamically route by goal & loan type.
  const activeRecipient = isPreApproval
    ? HOME_LOANS_EMAIL
    : resolveRecipientEmail({
        ...context,
        goal
      });

  const activeSubject = isPreApproval
    ? `Pre-Approval Request (${GOAL_LABELS[goal]}) — ${name.trim() || "New Borrower"}`
    : `${context.loanType || context.sourceLabel || GOAL_LABELS[goal]} — ${name.trim() || "Financing Inquiry"}`;

  const mailtoHref = buildMailtoHref({
    to: activeRecipient,
    subject: activeSubject,
    name: name.trim() || undefined,
    phone: phone.trim() || undefined,
    email: email.trim() || undefined,
    goalLabel: GOAL_LABELS[goal],
    loanType: context.loanType || context.sourceLabel,
    creditRange,
    propertyType: context.propertyType,
    loanAmount: loanAmount.trim() || context.loanAmount,
    state: propertyState,
    programsCompared: context.programsCompared,
    chatSummary: context.chatSummary,
    notes: notes.trim() || undefined
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    openMailtoLink(mailtoHref);
    setEmailOpenedNotice(
      `Your email draft to ${activeRecipient} has been opened with all your selections prefilled.`
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-2xl bg-[#071124] border border-gold-400/40 rounded-2xl shadow-2xl p-5 sm:p-7 relative max-h-[92vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact modal"
              className="absolute top-3.5 right-3.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Header */}
            <div className="flex items-start gap-3.5 mb-5 pr-12">
              <img
                src={BRAND_CREST_URL}
                alt="Yonas Capital crest"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border border-gold-400/50 shrink-0 mt-0.5"
              />
              <div className="space-y-1">
                <div className="text-[11px] font-mono text-gold-300 tracking-wide">
                  Yonas Ayalew Mengistu · NMLS #2643979 · NEXA Lending LLC NMLS #1660690
                </div>
                <h2
                  id="contact-modal-title"
                  className="text-xl sm:text-2xl font-serif font-semibold text-white leading-tight"
                >
                  {isPreApproval
                    ? "Get Pre-Approved — Start in Minutes"
                    : "Contact Yonas Directly"}
                </h2>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {isPreApproval
                    ? "Share a few quick details below to open a prefilled email to Yonas, or call or text directly."
                    : "Call, text, or email Yonas directly. Your selected loan options and estimator details are automatically included."}
                </p>
              </div>
            </div>

            {/* Big Call / Text / Email Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-3">
              <a
                href={YONAS_TEL_HREF}
                className="flex items-center justify-center gap-2.5 py-3.5 px-4 min-h-[48px] rounded-xl bg-gradient-to-r from-gold-400 via-gold-500 to-amber-600 hover:from-gold-300 hover:to-amber-500 text-navy-950 font-semibold text-sm transition-transform hover:-translate-y-0.5 shadow-lg shadow-gold-500/20"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <div className="text-left leading-tight">
                  <div className="text-xs font-bold uppercase tracking-wide">Call Yonas</div>
                  <div className="text-[11px] font-mono font-semibold">{YONAS_PHONE_DISPLAY}</div>
                </div>
              </a>

              <a
                href={YONAS_SMS_HREF}
                className="flex items-center justify-center gap-2.5 py-3.5 px-4 min-h-[48px] rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/45 text-emerald-200 font-semibold text-sm transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                <div className="text-left leading-tight">
                  <div className="text-xs font-bold uppercase tracking-wide text-white">Text Yonas</div>
                  <div className="text-[11px] font-mono text-emerald-300">{YONAS_PHONE_DISPLAY}</div>
                </div>
              </a>

              <a
                href={mailtoHref}
                onClick={() =>
                  setEmailOpenedNotice(
                    `Opened your email app addressed to ${activeRecipient}.`
                  )
                }
                className="flex items-center justify-center gap-2.5 py-3.5 px-4 min-h-[48px] rounded-xl bg-[#0D1B38] hover:bg-[#13264D] border border-gold-400/45 text-gold-200 font-semibold text-sm transition-colors"
              >
                <Mail className="w-4 h-4 text-gold-400 shrink-0" aria-hidden="true" />
                <div className="text-left leading-tight min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wide text-white">Email Yonas</div>
                  <div className="text-[10px] font-mono text-gold-300 truncate">{activeRecipient}</div>
                </div>
              </a>
            </div>

            {/* Secure NEXA Portal Application & Quick Inquiry Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
              <a
                href={APPLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] rounded-xl bg-gold-500/15 hover:bg-gold-500/25 border border-gold-400/60 text-gold-200 hover:text-white font-semibold text-xs transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-gold-400 shrink-0" aria-hidden="true" />
                <span>Start your secure application</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-gold-300 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={INQUIRY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 hover:border-gold-400/40 text-gray-200 hover:text-white font-semibold text-xs transition-colors"
              >
                <span>Send a quick inquiry</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-gold-400 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Context Summary Strip (if visitor selected programs, credit, amount, or chat) */}
            {(context.sourceLabel ||
              (context.programsCompared && context.programsCompared.length > 0) ||
              context.chatSummary) && (
              <div className="mb-5 p-3.5 rounded-xl bg-[#040916] border border-gold-400/25 text-xs space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-gold-300">
                  <span className="font-semibold uppercase tracking-wider">
                    Auto-Included Request Summary
                  </span>
                  <span className="text-gray-400">
                    Routing to:{" "}
                    <strong className="text-gold-200">{activeRecipient}</strong>
                  </span>
                </div>
                {context.sourceLabel && (
                  <div className="text-gray-200">
                    <span className="text-gray-400">Topic: </span>
                    <span className="font-medium text-white">{context.sourceLabel}</span>
                  </div>
                )}
                {context.programsCompared && context.programsCompared.length > 0 && (
                  <div className="text-gray-200">
                    <span className="text-gray-400">Programs: </span>
                    <span className="text-gold-200 font-mono">
                      {context.programsCompared.join(", ")}
                    </span>
                  </div>
                )}
                {context.chatSummary && (
                  <div className="text-gray-300 line-clamp-2">
                    <span className="text-gray-400">Assistant Chat Summary: </span>
                    {context.chatSummary}
                  </div>
                )}
              </div>
            )}

            {emailOpenedNotice && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-500/12 border border-emerald-400/35 text-xs text-emerald-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-white">{emailOpenedNotice}</p>
                  <p className="text-[11px] text-emerald-200/80 mt-0.5">
                    Prefer to reach out right away? Call or text{" "}
                    <a href={YONAS_TEL_HREF} className="underline text-gold-300 font-mono">
                      {YONAS_PHONE_DISPLAY}
                    </a>
                    .
                  </p>
                </div>
              </div>
            )}

            {/* Quick Prefilled Email Intake Form (Opens mailto — zero server posting) */}
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="cm-name" className="text-[11px] font-medium text-gray-300 block mb-1">
                    Full Name
                  </label>
                  <input
                    id="cm-name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#040916] border border-white/15 focus:border-gold-400 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="cm-phone" className="text-[11px] font-medium text-gray-300 block mb-1">
                    Phone Number
                  </label>
                  <input
                    id="cm-phone"
                    type="tel"
                    required
                    placeholder="(555) 123-4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#040916] border border-white/15 focus:border-gold-400 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="cm-email" className="text-[11px] font-medium text-gray-300 block mb-1">
                    Your Email
                  </label>
                  <input
                    id="cm-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#040916] border border-white/15 focus:border-gold-400 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Goal Selector */}
              <div>
                <label className="text-[11px] font-medium text-gold-300 block mb-1.5">
                  Financing Goal
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                  {(
                    [
                      { id: "buy", label: "Buy" },
                      { id: "refi", label: "Refi" },
                      { id: "cash-out", label: "Cash-Out" },
                      { id: "investment", label: "Investment" },
                      { id: "business", label: "Business" }
                    ] as { id: ContactGoalKey; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setGoal(opt.id)}
                      className={`py-2 px-2.5 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
                        goal === opt.id
                          ? "bg-gold-500 text-navy-950 font-bold border-gold-300"
                          : "bg-[#040916] text-gray-300 hover:text-white border-white/15"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="cm-credit" className="text-[11px] font-medium text-gray-300 block mb-1">
                    Estimated Credit Range
                  </label>
                  <select
                    id="cm-credit"
                    value={creditRange}
                    onChange={(e) => setCreditRange(e.target.value)}
                    className="w-full bg-[#040916] border border-white/15 focus:border-gold-400 rounded-lg px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                  >
                    {CREDIT_RANGES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="cm-amount" className="text-[11px] font-medium text-gray-300 block mb-1">
                    Price or Loan Amount
                  </label>
                  <input
                    id="cm-amount"
                    type="text"
                    placeholder="e.g. $450,000"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(e.target.value)}
                    className="w-full bg-[#040916] border border-white/15 focus:border-gold-400 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="cm-state" className="text-[11px] font-medium text-gray-300 block mb-1">
                    Property State
                  </label>
                  <select
                    id="cm-state"
                    value={propertyState}
                    onChange={(e) => setPropertyState(e.target.value)}
                    className="w-full bg-[#040916] border border-white/15 focus:border-gold-400 rounded-lg px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                  >
                    {US_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="cm-notes" className="text-[11px] font-medium text-gray-300 block mb-1">
                  Notes (Optional — do not include SSN, DOB, or account numbers)
                </label>
                <textarea
                  id="cm-notes"
                  rows={2}
                  placeholder="Timeline, down payment target, or questions for Yonas..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-[#040916] border border-white/15 focus:border-gold-400 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-gold-400 via-gold-500 to-amber-600 hover:from-gold-300 hover:to-amber-500 text-navy-950 font-semibold text-xs sm:text-sm tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-gold-500/20"
              >
                <Send className="w-4 h-4" />
                <span>
                  {isPreApproval
                    ? `Open Pre-Approval Email to ${HOME_LOANS_EMAIL}`
                    : `Open Prefilled Email to ${activeRecipient}`}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-center text-gray-400 leading-relaxed">
                Starting takes minutes. Final pre-approval requires a credit review and documentation.
              </p>
            </form>

            {/* Direct Contact Directory Footer inside Modal */}
            <div className="mt-4 pt-4 border-t border-white/10 space-y-2 text-[11px] text-gray-400">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
                <a
                  href={`mailto:${HOME_LOANS_EMAIL}`}
                  className="inline-flex items-center gap-1.5 text-gold-300 hover:text-gold-200 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Home Loans &amp; Refi: {HOME_LOANS_EMAIL}</span>
                </a>
                <a
                  href={`mailto:${BUSINESS_COMMERCIAL_EMAIL}`}
                  className="inline-flex items-center gap-1.5 text-gray-200 hover:text-gold-300 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-gold-400" />
                  <span>Business / Commercial / Investor: {BUSINESS_COMMERCIAL_EMAIL}</span>
                </a>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-gray-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>
                  For your privacy, never send SSN, date of birth, or financial account numbers via email or chat.
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
