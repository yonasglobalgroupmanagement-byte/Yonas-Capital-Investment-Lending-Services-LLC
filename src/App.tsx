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
import YonasCapitalLendingSection, { COMPLIANCE_BADGES } from "./components/YonasCapitalLendingSection";
import HomebuyerFaqSection from "./components/HomebuyerFaqSection";
import ContactModal from "./components/ContactModal";
import FloatingLoanAssistant from "./components/FloatingLoanAssistant";
import { LoanAssistantProvider, useLoanAssistant } from "./context/LoanAssistantContext";
import {
  BUSINESS_COMMERCIAL_EMAIL,
  ContactContext,
  HOME_LOANS_EMAIL,
  YONAS_PHONE_DISPLAY,
  YONAS_SMS_HREF,
  YONAS_TEL_HREF,
  APPLY_URL,
  INQUIRY_URL
} from "./utils/contactRouting";

const BRAND_CREST_URL =
  "/assets/aistudio/938709426_122096595255581230_416705882974628180_n_709ff06a.jpg";

const NAV_LINKS = [
  { label: "Programs", href: "#yonas-all-loan-categories" },
  { label: "Compare", href: "#compare" },
  { label: "Calculators", href: "#calculators" },
  { label: "FAQ", href: "#frequently-asked-questions" }
];

function AppShell() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactContext, setContactContext] = useState<ContactContext>({
    sourceLabel: "Applying for Financing, Home, Investment & Business Loans"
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
      sourceLabel: serviceName || "Applying for Financing, Home, Investment & Business Loans",
      loanType: serviceName || "Applying for Financing"
    });
  };

  const handleOpenPreApproval = () => {
    handleOpenContact({
      mode: "preapproval",
      goal: "buy",
      sourceLabel: "Get Pre-Approved - Start in Minutes",
      loanType: "Pre-Approval Request"
    });
  };

  return (
    <div id="app-root" className="flex min-h-screen flex-col bg-paper text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[var(--z-toast)] focus:bg-paper focus:p-4">Skip to content</a>

      {/* Masthead: links left, the crest and name centred, the call and the pre-approval right */}
      <header
        className={`sticky top-0 z-[var(--z-sticky-nav)] w-full border-b bg-paper transition-colors duration-200 ${
          scrolled ? "border-rule" : "border-transparent"
        }`}
      >
        <div className="container grid h-20 grid-cols-[1fr_auto_1fr] items-center gap-[var(--space-md)]">
          <nav aria-label="Primary navigation" className="hidden items-center gap-[var(--space-lg)] lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-ink-2 underline decoration-transparent underline-offset-8 transition-colors hover:text-ink hover:decoration-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Open the menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center justify-self-start rounded-[var(--radius-card)] border border-rule text-ink lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>

          <a href="#yonas-capital-lending" className="inline-flex items-center gap-[var(--space-sm)] whitespace-nowrap">
            <img
              src={BRAND_CREST_URL}
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 rounded-full"
            />
            <span className="font-display text-[length:var(--text-xl)] leading-none text-ink">Yonas Capital</span>
          </a>

          <div className="flex items-center justify-end gap-[var(--space-md)]">
            <a href={YONAS_TEL_HREF} className="hidden whitespace-nowrap tabular-nums text-ink hover:text-gold-200 xl:inline">
              {YONAS_PHONE_DISPLAY}
            </a>
            <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary hidden sm:inline-flex">
              Apply now
            </a>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="border-t border-rule bg-paper lg:hidden"
            >
              <div className="container grid gap-[var(--space-2xs)] py-[var(--space-md)]">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[48px] items-center text-[length:var(--text-lg)] text-ink"
                  >
                    {link.label}
                  </a>
                ))}
                <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-[var(--space-sm)]">
                  Apply now
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleOpenPreApproval();
                  }}
                  className="btn btn-quiet"
                >
                  Get pre-approved by email
                </button>
                <a href={YONAS_TEL_HREF} className="btn btn-quiet">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {YONAS_PHONE_DISPLAY}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main" className="relative flex-1">
        <YonasCapitalLendingSection onAction={handleOpenByLabel} onOpenContact={handleOpenContact} />
        <HomebuyerFaqSection />
      </main>

      {/* Letter close: a sign-off, the ways to reach Yonas, then the licensing block */}
      <footer className="border-t border-rule bg-paper-2 pb-[var(--space-4xl)] pt-[var(--section-gap-s)] md:pb-[var(--space-2xl)]">
        <div className="container grid grid-cols-1 gap-[var(--space-2xl)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
          <div className="lg:col-span-6">
            <p className="font-display text-[length:var(--text-section)] leading-tight text-ink">
              Tell me what you are financing, and I will compare the lenders.
            </p>
            <p className="mt-[var(--space-lg)] text-ink-2">
              Yonas Ayalew Mengistu
              <br />
              Licensed Executive Loan Officer &amp; Financier, Yonas Capital Investment &amp; Lending Services LLC
            </p>
            <div className="mt-[var(--space-xl)] flex flex-wrap gap-[var(--space-sm)]">
              <a href={APPLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Apply now
              </a>
              <a href={INQUIRY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
                Send an inquiry
              </a>
              <a href={YONAS_SMS_HREF} className="btn btn-quiet">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Text {YONAS_PHONE_DISPLAY}
              </a>
            </div>
          </div>

          <dl className="grid content-start gap-[var(--space-lg)] lg:col-span-5 lg:col-start-8">
            <div>
              <dt className="text-sm text-muted">Phone and text</dt>
              <dd>
                <a href={YONAS_TEL_HREF} className="text-[length:var(--text-lg)] tabular-nums text-ink hover:text-gold-200">
                  {YONAS_PHONE_DISPLAY}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Home loans and refinancing</dt>
              <dd>
                <a href={`mailto:${HOME_LOANS_EMAIL}`} className="break-words text-[length:var(--text-lg)] text-ink hover:text-gold-200">
                  {HOME_LOANS_EMAIL}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Business, commercial and investment</dt>
              <dd>
                <a href={`mailto:${BUSINESS_COMMERCIAL_EMAIL}`} className="break-words text-[length:var(--text-lg)] text-ink hover:text-gold-200">
                  {BUSINESS_COMMERCIAL_EMAIL}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div id="compliance-regulatory-section" className="container mt-[var(--space-3xl)]">
          <div className="grid grid-cols-1 gap-[var(--space-xl)] border-t border-rule pt-[var(--space-xl)] text-sm text-muted lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
            <div className="space-y-[var(--space-sm)] lg:col-span-6">
              <p className="text-ink-2">
                Yonas Capital Investment &amp; Lending Services LLC. Yonas Ayalew Mengistu, NMLS #2643979. Sponsoring company: NEXA Lending LLC (NEXA Mortgage, LLC), NMLS #1660690.
              </p>
              <p>
                Licensed as a Mortgage Loan Originator in South Carolina. Licenses in other states are pending. Commercial real estate loans are originated and arranged nationwide. Equal Housing Opportunity.
              </p>
              <p>
                This site gives estimates for education only. It is not a loan commitment, a rate lock or a Loan Estimate. Every loan is subject to credit, income, asset and property approval.
              </p>
              <p>
                <a
                  href="https://www.nmlsconsumeraccess.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-[var(--space-2xs)] text-ink underline underline-offset-4"
                >
                  NMLS Consumer Access
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>
            </div>
            <ul className="grid gap-[var(--space-sm)] lg:col-span-5 lg:col-start-8">
              {COMPLIANCE_BADGES.map((badge) => (
                <li key={badge.id}>
                  <span className="text-ink-2">{badge.shortTitle}</span>
                  <br />
                  {badge.fullTitle}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-[var(--space-xl)] flex flex-wrap items-center justify-between gap-[var(--space-md)] text-sm text-muted">
            <p>
              Photographs of homes and buildings are illustrations. &copy; {new Date().getFullYear()} Yonas Capital Investment &amp; Lending Services LLC
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex min-h-[44px] items-center gap-[var(--space-2xs)] text-ink underline underline-offset-4"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
              Back to top
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile contact bar: call, text, email */}
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-[var(--z-sticky)] border-t border-rule bg-paper-2 px-[var(--space-xs)] py-[var(--space-xs)] md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-[var(--space-xs)]">
          <a href={YONAS_TEL_HREF} className="btn btn-primary px-[var(--space-sm)]">
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            Call
          </a>
          <a href={YONAS_SMS_HREF} className="btn btn-quiet px-[var(--space-sm)]">
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
            Text
          </a>
          <button
            type="button"
            onClick={() => handleOpenContact({ sourceLabel: "Direct Email Inquiry", loanType: "Financing Inquiry" })}
            className="btn btn-quiet px-[var(--space-sm)]"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            Email
          </button>
        </div>
      </nav>

      <FloatingLoanAssistant onOpenContact={handleOpenContact} />

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} context={contactContext} />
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
