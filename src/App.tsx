/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  X,
  Send,
  Loader2,
  CheckCircle,
  AlertCircle,
  Mail,
  Phone,
  BadgeCheck
} from "lucide-react";
import YonasCapitalLendingSection from "./components/YonasCapitalLendingSection";

export default function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "Yonas Capital Investment & Lending Services LLC - Financing Readiness Consultation",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ success?: boolean; message?: string } | null>(null);

  const handleOpenInquiry = (serviceName: string) => {
    setFormData((prev) => ({
      ...prev,
      service: serviceName || "Financing Readiness Consultation"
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
      className="min-h-screen bg-[#040813] text-gray-100 selection:bg-gold-550 selection:text-navy-950"
    >
      <main className="relative z-10">
        <YonasCapitalLendingSection onAction={handleOpenInquiry} />
      </main>

      {/* Consultation Intake Modal triggered by Lending Section CTAs */}
      <AnimatePresence>
        {inquiryOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="w-full max-w-xl bg-[#070D1E] border border-gold-400/35 rounded-2xl shadow-2xl p-6 sm:p-8 relative max-h-[92vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setInquiryOpen(false)}
                aria-label="Close inquiry modal"
                className="absolute top-5 right-5 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1.5 mb-6 pr-8">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono text-gold-400 uppercase tracking-widest">
                  <BadgeCheck className="w-4 h-4 text-gold-400" />
                  <span>Yonas Capital Investment &amp; Lending Services LLC • NMLS ID: 2643979</span>
                </div>
                <h2 className="text-2xl font-serif text-white">
                  Request a Lending Consultation
                </h2>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Share your financing goal and preferred contact details. Yonas M. AyAlew (NMLS ID: 2643979) will respond with tailored wholesale options.
                </p>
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
                  <label className="text-[10px] font-mono text-gold-300 uppercase tracking-wider block mb-1">
                    Selected Topic / Loan Program
                  </label>
                  <input
                    type="text"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-[#050915] border border-gold-400/30 focus:border-gold-400 rounded-lg px-3.5 py-2.5 text-xs text-gold-200 focus:outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[10px] font-mono text-gray-400 uppercase block mb-1">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#050915] border border-white/10 focus:border-gold-400 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-gray-400 uppercase block mb-1">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#050915] border border-white/10 focus:border-gold-400 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[10px] font-mono text-gray-400 uppercase block mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#050915] border border-white/10 focus:border-gold-400 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-mono text-gray-400 uppercase block mb-1">
                      Entity / Company (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="LLC or Business Name"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-[#050915] border border-white/10 focus:border-gold-400 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-mono text-gray-400 uppercase block mb-1">
                    Financing Goal &amp; Notes
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Target loan amount, property type, timeline, or questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#050915] border border-white/10 focus:border-gold-400 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-lg bg-gradient-to-r from-gold-400 via-gold-500 to-amber-600 hover:from-gold-300 hover:to-amber-500 text-navy-950 font-bold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Lending Inquiry</span>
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
