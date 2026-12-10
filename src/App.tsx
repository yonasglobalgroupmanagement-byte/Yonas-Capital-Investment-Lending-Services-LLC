/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  X,
  Mail,
  Phone,
  MessageSquare,
  Menu,
  ArrowUp,
  ArrowUpRight,
  ExternalLink
} from "lucide-react";
import YonasCapitalLendingSection from "./components/YonasCapitalLendingSection";
import HomebuyerFaqSection from "./components/HomebuyerFaqSection";
import ContactModal from "./components/ContactModal";
import FloatingLoanAssistant from "./components/FloatingLoanAssistant";
import { LoanAssistantProvider, useLoanAssistant } from "./context/LoanAssistantContext";
import {
  APPLY_URL,
  BUSINESS_COMMERCIAL_EMAIL,
  ContactContext,
  HOME_LOANS_EMAIL,
  INQUIRY_URL,
  YONAS_PHONE_DISPLAY,
  YONAS_SMS_HREF,
  YONAS_TEL_HREF
} from "./utils/contactRouting";

const BRAND_CREST_URL =
  "/assets/aistudio/938709426_122096595255581230_416705882974628180_n_709ff06a.jpg";

const NAV_LINKS = [
  { label: "Programs", href: "#yonas-all-loan-categories" },
  { label: "Advisor", href: "#lending-advisor-chat" },
  { label: "Compare", href: "#compare-loan-programs" },
  { label: "Calculators", href: "#qualification-estimator" },
  { label: "FAQ", href: "#frequently-asked-questions" },
  { label: "Compliance", href: "#compliance-regulatory-section" }
];

function AppShell() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactContext, setContactContext] = useState<ContactContext>({
    sourceLabel: "Applying for Financing — Home, Investment & Business Loans"
  });

  const { getChatSummary } = useLoanAssistant();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const handleOpenContact = (ctx: ContactContext) => {
    const existingSummary = ctx.chatSummary || getChatSummary() || undefined;
    setContactContext({
      ...ctx,
      chatSummary: existingSummary
    });
    setContactOpen(true);
  };

  const handleOpenByLabel = (serviceName: string) => {
    handleOpenContact({
      sourceLabel: serviceName || "Applying for Financing — Home, Investment & Business Loans",
      loanType: serviceName || "Applying for Financing"
    });
  };

  return (
    <div
      id="app-root"
      className="min-h-screen bg-[#040813] text-gray-100 selection:bg-gold-550 selection:text-navy-950 flex flex-col"
    >
      {/* Sticky Top Header with Direct Contact Utility Bar & Primary Nav */}
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          scrolled
            ? "bg-[#040813]/95 backdrop-blur-md border-b border-gold-400/20"
            : "bg-[#040813]/85 backdrop-blur-sm border-b border-white/10"
        }`}
      >
        {/* Direct Contact Utility Strip (Phone + Both Emails) */}
        <div className="bg-[#030610]/95 border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] font-mono">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <a
                href={YONAS_TEL_HREF}
                className="inline-flex items-center gap-1.5 text-white hover:text-gold-300 transition-colors font-semibold"
              >
                <Phone className="w-3 h-3 text-gold-400 shrink-0" />
                <span>{YONAS_PHONE_DISPLAY}</span>
              </a>
              <span className="text-white/20 hidden sm:inline" aria-hidden="true">|</span>
              <a
                href={`mailto:${HOME_LOANS_EMAIL}`}
                className="inline-flex items-center gap-1.5 text-gold-300 hover:text-gold-200 transition-colors"
              >
                <Mail className="w-3 h-3 shrink-0" />
                <span className="hidden md:inline text-gray-400 font-sans">Home Loans:</span>
                <span>{HOME_LOANS_EMAIL}</span>
              </a>
              <span className="text-white/20 hidden lg:inline" aria-hidden="true">|</span>
              <a
                href={`mailto:${BUSINESS_COMMERCIAL_EMAIL}`}
                className="hidden sm:inline-flex items-center gap-1.5 text-gray-300 hover:text-gold-300 transition-colors"
              >
                <Mail className="w-3 h-3 text-gold-400 shrink-0" />
                <span className="hidden md:inline text-gray-400 font-sans">Business / Commercial:</span>
                <span>{BUSINESS_COMMERCIAL_EMAIL}</span>
              </a>
            </div>
            <div className="hidden xl:flex items-center gap-2 text-[10px] text-gray-400">
              <span>NMLS #2643979</span>
              <span className="text-white/20" aria-hidden="true">·</span>
              <span>NEXA Lending LLC NMLS #1660690</span>
            </div>
          </div>
        </div>

        {/* Main 3-Zone Brand & Navigation Row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Official Crest + Wordmark */}
          <a
            href="#yonas-capital-lending"
            className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-lg"
          >
            <img
              src={BRAND_CREST_URL}
              alt="Yonas Capital crest"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover border border-gold-400/50 shadow-md transition-transform duration-200 group-hover:scale-105"
            />
            <span className="font-serif text-lg sm:text-xl lg:text-2xl font-semibold tracking-wide text-white whitespace-nowrap shrink-0">
              Yonas Capital
            </span>
          </a>

          {/* Zone 2: Concise Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-300"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-gray-300 hover:text-gold-200 transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-gold-400 after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Prominent Gold Apply Now CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-lg bg-gradient-to-r from-gold-300 via-gold-500 to-amber-600 hover:from-gold-200 hover:to-amber-500 text-navy-950 font-bold text-xs tracking-wide transition-transform duration-200 hover:-translate-y-0.5 shadow-md shadow-gold-500/25 whitespace-nowrap shrink-0 ring-1 ring-gold-200/50"
            >
              <span>Apply now</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border border-white/15 text-gray-200 hover:text-gold-300 hover:border-gold-400/40 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Compact Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="lg:hidden border-t border-white/10 bg-[#050C1D]/98 backdrop-blur-xl px-4 py-4 space-y-3"
            >
              <div className="flex flex-col space-y-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-2.5 rounded-lg text-sm font-medium text-gray-200 hover:text-gold-300 hover:bg-white/5 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <a
                  href={APPLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 px-4 min-h-[44px] rounded-lg bg-gradient-to-r from-gold-300 via-gold-500 to-amber-600 text-navy-950 font-bold text-xs tracking-wide flex items-center justify-center gap-1.5"
                >
                  <span>Apply now</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={INQUIRY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 px-4 min-h-[44px] rounded-lg bg-[#0D1C3A] border border-gold-400/45 text-gold-200 font-semibold text-xs tracking-wide flex items-center justify-center gap-1.5"
                >
                  <span>Send an inquiry</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-1.5 text-xs font-mono">
                <a
                  href={YONAS_TEL_HREF}
                  className="flex items-center gap-2 text-white hover:text-gold-300 py-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-400" aria-hidden="true" />
                  <span>Call {YONAS_PHONE_DISPLAY}</span>
                </a>
                <a
                  href={`mailto:${HOME_LOANS_EMAIL}`}
                  className="flex items-center gap-2 text-gold-300 hover:text-gold-200 py-1.5"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Home Loans: {HOME_LOANS_EMAIL}</span>
                </a>
                <a
                  href={`mailto:${BUSINESS_COMMERCIAL_EMAIL}`}
                  className="flex items-center gap-2 text-gray-300 hover:text-gold-300 py-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-gold-400" aria-hidden="true" />
                  <span>Business &amp; Commercial: {BUSINESS_COMMERCIAL_EMAIL}</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10 flex-1">
        <YonasCapitalLendingSection
          onAction={handleOpenByLabel}
          onOpenContact={handleOpenContact}
        />
        <HomebuyerFaqSection />
      </main>

      {/* Brand, Direct Contact & Regulatory Compliance Footer */}
      <footer className="bg-[#030610] border-t border-gold-400/20 pt-14 pb-24 md:pb-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="flex items-center gap-4">
              <img
                src={BRAND_CREST_URL}
                alt="Yonas Capital crest"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-full object-cover border border-gold-400/50 shadow-lg shrink-0"
              />
              <div>
                <div className="font-serif text-xl sm:text-2xl font-semibold text-white tracking-wide">
                  Yonas Capital Investment &amp; Lending Services LLC
                </div>
                <div className="text-xs text-gold-300 mt-0.5">
                  Powered by NEXA Lending · Wholesale Access to 300+ Lenders
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-3 sm:gap-4 text-xs font-mono">
              <a
                href={APPLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] rounded-lg bg-gradient-to-r from-gold-300 via-gold-500 to-amber-600 hover:from-gold-200 hover:to-amber-500 text-navy-950 font-bold transition-colors"
              >
                <span>Apply now</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={INQUIRY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-lg bg-white/5 hover:bg-gold-500/15 border border-gold-400/40 text-gold-200 hover:text-white font-semibold transition-colors"
              >
                <span>Send an inquiry</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <span className="text-white/20 hidden sm:inline" aria-hidden="true">·</span>
              <a
                href={YONAS_TEL_HREF}
                className="inline-flex items-center gap-2 min-h-[44px] text-white hover:text-gold-300 transition-colors font-semibold"
              >
                <Phone className="w-4 h-4 text-gold-400 shrink-0" aria-hidden="true" />
                <span>{YONAS_PHONE_DISPLAY}</span>
              </a>
              <span className="text-white/20 hidden sm:inline" aria-hidden="true">·</span>
              <a
                href={`mailto:${HOME_LOANS_EMAIL}`}
                className="inline-flex items-center gap-2 min-h-[44px] text-gold-300 hover:text-gold-200 transition-colors break-all sm:break-normal"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Home Loans: {HOME_LOANS_EMAIL}</span>
              </a>
              <span className="text-white/20 hidden sm:inline" aria-hidden="true">·</span>
              <a
                href={`mailto:${BUSINESS_COMMERCIAL_EMAIL}`}
                className="inline-flex items-center gap-2 min-h-[44px] text-gray-200 hover:text-gold-300 transition-colors break-all sm:break-normal"
              >
                <Mail className="w-4 h-4 text-gold-400 shrink-0" aria-hidden="true" />
                <span>Business &amp; Commercial: {BUSINESS_COMMERCIAL_EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="Back to top"
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg bg-white/5 hover:bg-gold-500 text-gray-200 hover:text-navy-950 border border-white/15 hover:border-gold-400 transition-colors cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 text-xs text-gray-400 leading-relaxed">
            <div className="flex items-start gap-3.5 max-w-4xl">
              <div className="shrink-0 text-gold-400 pt-0.5" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
                  <path
                    d="M24 6L5 20.5V24H9V41H39V24H43V20.5L24 6Z"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <rect x="16" y="24" width="16" height="3.2" fill="currentColor" />
                  <rect x="16" y="31" width="16" height="3.2" fill="currentColor" />
                </svg>
              </div>
              <div className="space-y-1.5">
                <p className="text-gray-200">
                  <strong className="text-white">Yonas Capital Investment &amp; Lending Services LLC</strong> · Yonas Ayalew Mengistu,{" "}
                  <strong className="font-mono text-gold-300">NMLS #2643979</strong> · Sponsoring Company:{" "}
                  <strong className="text-white">NEXA Lending LLC (NEXA Mortgage, LLC)</strong>,{" "}
                  <strong className="font-mono text-gold-300">NMLS #1660690</strong>.
                </p>
                <p>
                  Licensed as a Mortgage Loan Originator in South Carolina. Licenses in other states are pending.{" "}
                  <strong className="text-gray-200">Equal Housing Opportunity.</strong>
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  <a
                    href="https://www.nmlsconsumeraccess.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-gold-300 hover:text-gold-200 underline underline-offset-4 font-mono text-[11px] transition-colors"
                  >
                    <span>NMLS Consumer Access (nmlsconsumeraccess.org)</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                  <span className="text-white/20" aria-hidden="true">·</span>
                  <a
                    href={YONAS_SMS_HREF}
                    className="text-gray-300 hover:text-gold-300 font-mono text-[11px] transition-colors"
                  >
                    Text {YONAS_PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </div>

            <div className="text-[11px] font-mono text-gray-500 shrink-0">
              © {new Date().getFullYear()} Yonas Capital Investment &amp; Lending Services LLC
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom Contact Bar on Mobile (Call | Text | Email) */}
      <nav
        aria-label="Mobile quick contact bar"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#050C1D]/96 backdrop-blur-lg border-t border-gold-400/35 px-2 py-2 shadow-[0_-8px_30px_rgba(0,0,0,0.75)]"
      >
        <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
          <a
            href={YONAS_TEL_HREF}
            className="flex items-center justify-center gap-1.5 py-2.5 min-h-[44px] rounded-xl bg-gradient-to-r from-gold-400 via-gold-500 to-amber-600 text-navy-950 font-bold text-xs shadow-md"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={YONAS_SMS_HREF}
            className="flex items-center justify-center gap-1.5 py-2.5 min-h-[44px] rounded-xl bg-emerald-500/15 border border-emerald-400/45 text-emerald-200 font-semibold text-xs"
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>Text</span>
          </a>
          <button
            type="button"
            onClick={() =>
              handleOpenContact({
                sourceLabel: "Direct Email Inquiry",
                loanType: "Financing Inquiry"
              })
            }
            className="flex items-center justify-center gap-1.5 py-2.5 min-h-[44px] rounded-xl bg-[#0D1B38] border border-gold-400/45 text-gold-200 font-semibold text-xs cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5 text-gold-400 shrink-0" aria-hidden="true" />
            <span>Email</span>
          </button>
        </div>
      </nav>

      {/* Floating AI Loan Assistant (Bottom-Right on Every Section) */}
      <FloatingLoanAssistant onOpenContact={handleOpenContact} />

      {/* Reusable Direct Contact & Pre-Approval Modal (Call / Text / Prefilled Mailto) */}
      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        context={contactContext}
      />
    </div>
  );
}

export default function App() {
  return (
    <LoanAssistantProvider>
      <AppShell />
    </LoanAssistantProvider>
  );
}
