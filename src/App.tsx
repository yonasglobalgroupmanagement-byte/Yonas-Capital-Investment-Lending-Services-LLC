/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  X,
  Send,
  Loader2,
  CheckCircle,
  AlertCircle,
  Mail,
  Phone,
  Menu,
  ArrowUp
} from "lucide-react";
import YonasCapitalLendingSection from "./components/YonasCapitalLendingSection";

const BRAND_CREST_URL =
  "/assets/aistudio/938709426_122096595255581230_416705882974628180_n_709ff06a.jpg";

const NAV_LINKS = [
  { label: "Programs", href: "#yonas-all-loan-categories" },
  { label: "Advisor", href: "#lending-advisor-chat" },
  { label: "Compare", href: "#compare-loan-programs" },
  { label: "Calculators", href: "#qualification-estimator" },
  { label: "Compliance", href: "#compliance-regulatory-section" }
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "Applying for Financing — Capital Acquisition & Allocation",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ success?: boolean; message?: string } | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleOpenInquiry = (serviceName: string) => {
    setFormData((prev) => ({
      ...prev,
      service: serviceName || "Applying for Financing — Capital Acquisition & Allocation"
    }));
    setStatus(null);
    setInquiryOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setStatus({
        success: false,
        message: "Please provide both your full name and email address."
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (response.ok) {
        setStatus({
          success: true,
          message:
            data.message ||
            "Your lending inquiry has been received. A licensed officer will follow up promptly."
        });
        setFormData((prev) => ({
          ...prev,
          name: "",
          company: "",
          email: "",
          phone: "",
          message: ""
        }));
      } else {
        setStatus({
          success: false,
          message: data.error || "Unable to submit inquiry. Please try again."
        });
      }
    } catch {
      setStatus({
        success: false,
        message: "Unable to reach the intake server. Please try again or call directly."
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="app-root"
      className="min-h-screen bg-[#040813] text-gray-100 selection:bg-gold-550 selection:text-navy-950 flex flex-col"
    >
      {/* Sleek 3-Zone Top Brand Bar */}
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          scrolled
            ? "bg-[#040813]/92 backdrop-blur-md border-b border-gold-400/20"
            : "bg-[#040813]/75 backdrop-blur-sm border-b border-white/5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Official Crest + Single-Line Wordmark */}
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
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-white whitespace-nowrap shrink-0">
              Yonas Capital
            </span>
          </a>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-300"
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

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() =>
                handleOpenInquiry("Applying for Financing — Capital Acquisition & Allocation")
              }
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-gradient-to-r from-gold-400 via-gold-500 to-amber-600 hover:from-gold-300 hover:to-amber-500 text-navy-950 font-semibold text-xs tracking-wide transition-transform duration-200 hover:-translate-y-0.5 shadow-md shadow-gold-500/20 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Apply for Financing
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 text-gray-200 hover:text-gold-300 hover:border-gold-400/40 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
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
              className="md:hidden border-t border-white/10 bg-[#050C1D]/98 backdrop-blur-xl px-4 py-4 space-y-3"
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
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleOpenInquiry("Applying for Financing — Capital Acquisition & Allocation");
                }}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-gold-400 via-gold-500 to-amber-600 text-navy-950 font-semibold text-xs tracking-wide cursor-pointer"
              >
                Apply for Financing
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="relative z-10 flex-1">
        <YonasCapitalLendingSection onAction={handleOpenInquiry} />
      </main>

      {/* Quiet Brand & Regulatory Compliance Footer */}
      <footer className="bg-[#030610] border-t border-gold-400/20 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="flex items-center gap-4">
              <img
                src={BRAND_CREST_URL}
                alt="Yonas Capital crest"
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-full object-cover border border-gold-400/50 shadow-lg"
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

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
              <a
                href="mailto:Yonas@YGGlobal.us"
                className="inline-flex items-center gap-2 text-gold-300 hover:text-gold-200 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Yonas@YGGlobal.us</span>
              </a>
              <span className="text-white/20" aria-hidden="true">·</span>
              <a
                href="tel:+17208626380"
                className="inline-flex items-center gap-2 text-white hover:text-gold-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-400" />
                <span>+1 (720) 862-6380</span>
              </a>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="Back to top"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/5 hover:bg-gold-500 text-gray-300 hover:text-navy-950 border border-white/10 hover:border-gold-400 transition-colors cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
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
                  <strong className="text-white">Yonas Capital Investment &amp; Lending Services LLC</strong> · Yonas M. AyAlew,{" "}
                  <strong className="font-mono text-gold-300">NMLS #2643979</strong> · Sponsoring Company:{" "}
                  <strong className="text-white">NEXA Mortgage, LLC (NEXA Lending)</strong>,{" "}
                  <strong className="font-mono text-gold-300">NMLS #1660690</strong>.
                </p>
                <p>
                  Actively licensed as a Mortgage Loan Originator in California, Colorado, Georgia, Michigan, Mississippi, and New Hampshire. Equal Housing Opportunity · Equal Housing Lender.
                </p>
              </div>
            </div>

            <div className="text-[11px] font-mono text-gray-500 shrink-0">
              © {new Date().getFullYear()} Yonas Capital Investment &amp; Lending Services LLC
            </div>
          </div>
        </div>
      </footer>

      {/* Consultation & Financing Application Modal */}
      <AnimatePresence>
        {inquiryOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.18 }}
              className="w-full max-w-xl bg-[#071124] border border-gold-400/35 rounded-2xl shadow-2xl p-6 sm:p-8 relative max-h-[92vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setInquiryOpen(false)}
                aria-label="Close inquiry modal"
                className="absolute top-5 right-5 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-start gap-4 mb-6 pr-8">
                <img
                  src={BRAND_CREST_URL}
                  alt="Yonas Capital crest"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-gold-400/50 shrink-0 mt-0.5"
                />
                <div className="space-y-1">
                  <div className="text-[11px] font-mono text-gold-300 tracking-wide">
                    Yonas Capital Lending · NMLS #2643979
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-white leading-tight">
                    Apply for Financing or Request Advisory
                  </h2>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Share your capital acquisition, allocation, or mortgage goal. Yonas M. AyAlew will respond with structured wholesale options across 300+ lending partners.
                  </p>
                </div>
              </div>

              {status && (
                <div
                  className={`p-3.5 mb-5 rounded-lg text-xs flex items-start gap-2.5 ${
                    status.success
                      ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-300"
                      : "bg-rose-500/10 border border-rose-500/30 text-rose-300"
                  }`}
                >
                  {status.success ? (
                    <CheckCircle className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                  )}
                  <p className="leading-relaxed">{status.message}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-[11px] font-medium text-gold-300 block mb-1.5">
                    Selected Financing Program / Inquiry
                  </label>
                  <input
                    type="text"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-[#040916] border border-gold-400/30 focus:border-gold-400 rounded-lg px-3.5 py-2.5 text-xs text-gold-200 focus:outline-none transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[11px] font-medium text-gray-300 block mb-1.5">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#040916] border border-white/10 focus:border-gold-400 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-gray-300 block mb-1.5">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#040916] border border-white/10 focus:border-gold-400 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[11px] font-medium text-gray-300 block mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#040916] border border-white/10 focus:border-gold-400 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-medium text-gray-300 block mb-1.5">
                      Entity / Company (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="LLC or Business Name"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-[#040916] border border-white/10 focus:border-gold-400 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-medium text-gray-300 block mb-1.5">
                    Financing Goal &amp; Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Target loan amount, property type, timeline, or capital allocation details..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#040916] border border-white/10 focus:border-gold-400 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-lg bg-gradient-to-r from-gold-400 via-gold-500 to-amber-600 hover:from-gold-300 hover:to-amber-500 text-navy-950 font-semibold text-xs tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Request...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Financing Inquiry</span>
                    </>
                  )}
                </button>
              </form>

              <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-gray-400">
                <a
                  href="mailto:Yonas@YGGlobal.us"
                  className="inline-flex items-center gap-1.5 text-gold-300 hover:text-gold-200 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Yonas@YGGlobal.us</span>
                </a>
                <a
                  href="tel:+17208626380"
                  className="inline-flex items-center gap-1.5 text-white hover:text-gold-300 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-400" />
                  <span>+1 (720) 862-6380</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
