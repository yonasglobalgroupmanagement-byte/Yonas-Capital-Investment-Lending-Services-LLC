import { useState, FormEvent, useEffect } from "react";
import { Mail, Phone, Building2, MapPin, Send, CheckCircle, AlertCircle, Loader2, ShieldCheck, CheckCircle2 } from "lucide-react";
import StepProgressIndicator, { StepItem } from "./StepProgressIndicator";

interface ContactProps {
  selectedService?: string;
}

export default function Contact({ selectedService }: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "Dealership Operations Management",
    message: ""
  });

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ success?: boolean; message?: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setStatus({ success: false, message: "Please supply both full name and professional email to proceed." });
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          company: formData.company,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setStatus({ success: true, message: data.message });
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          service: "Dealership Operations Management",
          message: ""
        });
      } else {
        setStatus({ success: false, message: data.error || "Failed to submit consultation credentials." });
      }
    } catch (err) {
      console.error(err);
      setStatus({ success: false, message: "Server connection failed. Fiduciary intake ports are timed out." });
    } finally {
      setLoading(false);
    }
  };

  const servicesInterest = [
    "Dealership Operations Management",
    "Commercial Capital Strategy & Funding",
    "Real Estate Portfolio & DSCR Lending",
    "HELOC & HELOAN Property Guidance",
    "Sovereign Brand Identity & Campaigns",
    "YonaAnalytica AI Reporting Structures"
  ];

  const CONTACT_START_STEPS: StepItem[] = [
    {
      step: 1,
      phase: "Phase I: Sector Routing",
      title: "Profile Submission & Entity Categorization",
      description: "Submit your corporate details, current operating division interest, baseline revenue metrics, and specific consulting objectives.",
      timeline: "2-3 Minutes",
      completionPercentage: 33,
      statusBadge: "Preliminary Intake",
      clarityInsight: "Routes your intake dossier directly to the specialized division desk (Management, Enterprise, Analytica, or Lending).",
      deliverables: ["Confidential Profile Routing", "Intake Scope Fact Sheet", "Designated Fiduciary Officer"],
      icon: Building2
    },
    {
      step: 2,
      phase: "Phase II: Scope Verification",
      title: "Executive Review & Scope Verification",
      description: "Our corporate team conducts preliminary conflict check, examines sector feasibility, and prepares a tailored briefing agenda.",
      timeline: "Same Business Day",
      completionPercentage: 66,
      statusBadge: "Executive Clearance",
      clarityInsight: "Ensures both parties enter the consultation with verified background numbers, market data, and targeted growth avenues.",
      deliverables: ["Preliminary Feasibility Review", "Conflict Clearance", "Customized Consultation Agenda"],
      icon: ShieldCheck
    },
    {
      step: 3,
      phase: "Phase III: Fiduciary Session",
      title: "Direct Strategic Consultation & Roadmap Delivery",
      description: "Private executive consultation with senior leadership to present customized terms, restructuring roadmaps, and immediate action steps.",
      timeline: "Scheduled Session",
      completionPercentage: 100,
      statusBadge: "Strategic Briefing",
      clarityInsight: "Delivers an actionable execution roadmap with clear engagement milestones, funding paths, or operational timelines.",
      deliverables: ["1-on-1 Executive Strategy Briefing", "Customized Scope of Work", "Immediate Action Matrix"],
      icon: CheckCircle2
    }
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-navy-950/15">
      
      {/* Background visual accents */}
      <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-gold-500/10 to-transparent" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-1/4 left-1/4 w-[380px] h-[380px] bg-gold-400/5 rounded-full blur-[140px] animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* ========================================================= */}
        {/* THREE STEPS TO GET STARTED: CONSULTATION & ROUTING ROADMAP */}
        {/* ========================================================= */}
        <StepProgressIndicator 
          sectionId="contact-three-steps"
          badgeText="Three Steps to Get Started • Executive Intake Track"
          title="Three Steps to Get Started"
          subtitle="A streamlined 3-phase journey from confidential profile submission to verified executive review and private 1-on-1 strategic consultation. Hover or click each milestone for real-time progress animations and onboarding feedback."
          steps={CONTACT_START_STEPS}
          themeColor="gold"
          actionButtonLabel="Proceed to Intake"
          onAction={() => {
            const input = document.getElementById("client-name");
            if (input) input.focus();
          }}
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">
          
          {/* Fiduciary boarding introduction */}
          <div className="lg:col-span-5 flex flex-col h-full justify-between">
            <div>
              <span className="text-[10px] font-mono tracking-[0.3em] text-gold-400 uppercase font-semibold">
                Fiduciary Intake Portal
              </span>
              <h2 className="font-display font-medium text-3xl sm:text-4xl text-white mt-2 mb-6 tracking-tight">
                Initiate Corporate <br />Consultation
              </h2>
              
              <p className="text-sm text-gray-300 font-light leading-relaxed mb-8 max-w-md">
                Securely boarding a business profile under the Yonas Global Group LLC umbrella opens access to combined management networks, liquidity placements, and elite marketing frameworks. Complete our preliminary routing index to get started.
              </p>

              {/* Direct Office Lines */}
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded bg-navy-900 border border-white/5 flex items-center justify-center text-gold-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-gray-500 uppercase block">DIRECT SECURE INBOX</span>
                    <a href="mailto:Yonas@YGGlobal.us" className="text-xs text-white hover:text-gold-200 transition-colors font-mono">
                      Yonas@YGGlobal.us
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded bg-navy-900 border border-white/5 flex items-center justify-center text-gold-400 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-gray-500 uppercase block">DIRECT CELL &amp; CORPORATE LINES</span>
                    <a href="tel:+17208626380" className="text-xs text-gold-300 hover:text-gold-200 transition-colors font-mono font-semibold block">
                      Cell: +1 (720) 862-6380
                    </a>
                    <p className="text-xs text-white font-mono mt-0.5">
                      Corporate: +1 (800) YONAS-GLOBAL
                    </p>
                    <p className="text-[11px] text-gray-400 font-mono mt-0.5">
                      Office: +1 (850) 424-7277 ext. 160 • Desk: +1 (310) 750-4959
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded bg-navy-900 border border-white/5 flex items-center justify-center text-gold-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-gray-500 uppercase block">REPRESENTATIVE LOCATIONS</span>
                    <p className="text-xs text-gray-300 font-light leading-snug">
                      Denver • Atlanta • Los Angeles • Washington D.C. • Addis Ababa, Ethiopia
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Lending Licensure & Equal Housing Notice */}
            <div className="mt-10 pt-6 border-t border-white/10 text-[11px] text-gray-400 font-sans leading-relaxed space-y-1.5">
              <p className="text-gray-200 font-medium">
                Yonas Capital Investment &amp; Lending Services LLC • Yonas M. AyAlew, NMLS ID 2643979
              </p>
              <p>
                Sponsoring company: NEXA Mortgage, LLC (NEXA Lending), NMLS ID 1660690. Actively licensed as a Mortgage Loan Originator in California, Colorado, Georgia, Michigan, Mississippi and New Hampshire.
              </p>
              <p className="text-gold-300 font-mono text-[10px] uppercase tracking-wider pt-0.5">
                Equal Housing Opportunity • Equal Housing Lender
              </p>
            </div>
          </div>

          {/* Interactive Intake Registry Form */}
          <div className="lg:col-span-7">
            <div className="p-6 md:p-8 rounded-lg bg-gradient-to-br from-[#080d1e] to-[#04060d] border border-gold-400/20 shadow-2xl relative">
              
              {status && (
                <div className={`p-4 mb-6 rounded text-xs flex items-start gap-2 ${
                  status.success
                    ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-300"
                    : "bg-rose-500/10 border border-rose-500/20 text-rose-300"
                }`}>
                  {status.success ? (
                    <CheckCircle className="w-4.5 h-4.5 shrink-0 mt-0.5 text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-4.5 h-4.5 shrink-0 mt-0.5 text-rose-400" />
                  )}
                  <div>
                    <p className="font-semibold">{status.success ? "File Registration Secure" : "Diagnostic Check Failed"}</p>
                    <p className="mt-1 leading-relaxed opacity-90">{status.message}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Visual Section Headers inside grid form to emphasize luxury financial agency style */}
                <div className="border-b border-white/5 pb-2">
                  <span className="text-[9px] font-mono tracking-widest text-gold-400 uppercase font-semibold">
                    Step 01. Enterprise Contacts Profile
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-mono text-gray-400 block mb-1">FULL NAME *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Marcus Aurelius"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#050915] border border-white/10 focus:border-gold-400 rounded px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-gray-400 block mb-1">COMPANY NAME</label>
                    <input
                      type="text"
                      placeholder="e.g. Aurelius Enterprises LLC"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-[#050915] border border-white/10 focus:border-gold-400 rounded px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-mono text-gray-400 block mb-1">PROFESSIONAL EMAIL *</label>
                    <input
                      required
                      type="email"
                      placeholder="e.g. marcus@aurelius.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#050915] border border-white/10 focus:border-gold-400 rounded px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-gray-400 block mb-1">PHONE NUMBER</label>
                    <input
                      type="tel"
                      placeholder="e.g. +1 (555) 0199"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#050915] border border-white/10 focus:border-gold-400 rounded px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="border-b border-white/5 pb-2 pt-2">
                  <span className="text-[9px] font-mono tracking-widest text-gold-400 uppercase font-semibold">
                    Step 02. Select Primary Subsidiary Alignment
                  </span>
                </div>

                {/* Service Select */}
                <div>
                  <label className="text-[10px] font-mono text-gray-400 block mb-1">SERVICE SPECIALTY ARCHITECTURE</label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-[#050915] border border-white/10 focus:border-gold-400 rounded px-3.5 py-2.5 text-xs text-white focus:outline-none transition-all"
                  >
                    {servicesInterest.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>

                {/* Brief Message */}
                <div>
                  <label className="text-[10px] font-mono text-gray-400 block mb-1">PRELIMINARY INTAKE REQUEST NOTES</label>
                  <textarea
                    rows={4}
                    placeholder="Briefly review key pain-points, ongoing corporate goals, or assets placement targets..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#050915] border border-white/10 focus:border-gold-400 rounded px-3.5 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded bg-gradient-to-r from-gold-300 via-gold-400 to-gold-550 hover:from-gold-200 hover:to-gold-400 text-navy-950 font-bold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 shadow-xl shadow-gold-900/10 cursor-pointer disabled:opacity-55"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-navy-950" />
                      REGISTERING BOARD CONNECTIONS...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5 text-navy-950" />
                      Start Building With Yonas Global Group
                    </>
                  )}
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
