import { ShieldCheck, ArrowUp, Mail, Landmark } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-navy-950 border-t border-white/5 py-16 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top bar with Monogram logo and Scroll Back */}
        <div className="flex flex-col md:flex-row items-center justify-between pb-12 mb-12 border-b border-white/5 gap-6">
          <a href="#hero" className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center rounded bg-navy-900 border border-gold-400/30 overflow-hidden">
              <img
                src="/yonas_logo.png"
                alt="Yonas Global Logo"
                className="w-full h-full object-cover scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-[#ffffff] text-sm tracking-widest uppercase">
                Yonas Global Group
              </span>
              <span className="text-[8px] font-mono text-gold-400 tracking-[0.2em] -mt-1 font-semibold">
                PARENT HOLDING UNIFIED PLATFORM
              </span>
            </div>
          </a>

          <div className="flex items-center gap-8 text-[11px] font-mono text-gray-500 uppercase tracking-widest bg-[#050915] border border-white/5 px-4 py-2 rounded">
            <span>Class: Holding Entity</span>
            <span>•</span>
            <span>Fiduciary Audited</span>
          </div>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded bg-[#0b142d] hover:bg-gold-550 border border-white/5 hover:border-gold-300 transition-all flex items-center justify-center text-gray-400 hover:text-navy-950 shadow"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Informational Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          <div>
            <span className="text-[10px] font-mono text-gray-400 tracking-widest uppercase block mb-4">
              Holding Framework
            </span>
            <p className="text-xs text-gray-400 font-light leading-relaxed mb-4">
              Yonas Global Group LLC coordinates operations across five premium, separately registered corporate vehicle structures to deliver long-term protection.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-gold-400 font-mono">
              <ShieldCheck className="w-4 h-4" />
              <span>Sovereign Asset Vault</span>
            </div>
          </div>

          <div>
            <span className="text-[10px] font-mono text-gray-400 tracking-widest uppercase block mb-4">
              Subsidiaries Registry
            </span>
            <ul className="space-y-2 text-xs text-gray-400 font-light">
              <li><a href="#structure" className="hover:text-gold-200 transition-colors">Yonas Management Inc.</a></li>
              <li><a href="#structure" className="hover:text-gold-200 transition-colors">Yonas Enterprise LLC</a></li>
              <li><a href="#structure" className="hover:text-gold-200 transition-colors">Yonas Capital Investment &amp; Lending Services LLC (NMLS ID: 2643979)</a></li>
              <li><a href="#structure" className="hover:text-gold-200 transition-colors">Yonas Brand Management Services</a></li>
              <li><a href="#structure" className="hover:text-gold-200 transition-colors">YonaAnalytica Inc.</a></li>
            </ul>
          </div>

          <div>
            <span className="text-[10px] font-mono text-gray-400 tracking-widest uppercase block mb-4">
              Services Directory
            </span>
            <ul className="space-y-2 text-xs text-gray-400 font-light">
              <li><a href="#services" className="hover:text-gold-200 transition-colors">Dealership Asset Flow</a></li>
              <li><a href="#services" className="hover:text-gold-200 transition-colors">Wholesale Rates &amp; Mortgage Lending (NMLS: 2643979)</a></li>
              <li><a href="#services" className="hover:text-gold-200 transition-colors">Portfolio &amp; DSCR Lending</a></li>
              <li><a href="#services" className="hover:text-gold-200 transition-colors">Commercial Liquidity Bridge</a></li>
              <li><a href="#services" className="hover:text-gold-200 transition-colors">Brand Identity Modeling</a></li>
              <li><a href="#services" className="hover:text-gold-200 transition-colors">AI Diagnostics &amp; Auditing</a></li>
            </ul>
          </div>

          <div>
            <span className="text-[10px] font-mono text-gray-400 tracking-widest uppercase block mb-4">
              Official Contact &amp; Offices
            </span>
            <p className="text-xs text-gray-400 font-light leading-relaxed mb-2">
              Denver | Atlanta | Los Angeles | Washington D.C. | Addis Ababa, Ethiopia
            </p>
            <div className="space-y-1.5 mt-3">
              <a
                href="mailto:Yonas@YGGlobal.us"
                className="text-xs text-gold-400 hover:underline inline-block bg-white/5 border border-white/5 px-2.5 py-1 rounded font-mono"
              >
                Yonas@YGGlobal.us
              </a>
              <div className="pt-1">
                <a
                  href="tel:+17208626380"
                  className="text-xs text-white hover:text-gold-300 transition-colors font-mono font-semibold block"
                >
                  Cell: +1 (720) 862-6380
                </a>
                <p className="text-[11px] text-gray-400 font-mono mt-0.5">
                  Corporate: +1 (800) YONAS-GLOBAL
                </p>
                <p className="text-[11px] text-gray-500 font-mono">
                  Office: +1 (850) 424-7277 ext. 160 • Desk: +1 (310) 750-4959
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Regulatory disclaimer & Equal Housing notice */}
        <div className="pt-8 border-t border-white/5 flex flex-col lg:flex-row items-start lg:items-center justify-between text-[10px] text-gray-500 gap-6 font-mono">
          <div className="flex items-start gap-3.5 max-w-4xl">
            <div className="shrink-0 flex flex-col items-center text-gold-400 pt-0.5" aria-hidden="true">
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
              <p className="text-gray-300">
                © {new Date().getFullYear()} Yonas Global Group LLC. All rights reserved.
              </p>
              <p className="font-sans text-[11px] text-gray-300 leading-relaxed">
                <strong>Yonas Capital Investment &amp; Lending Services LLC</strong>; Yonas M. AyAlew, <strong>NMLS ID 2643979</strong>; sponsoring company <strong>NEXA Mortgage, LLC (NEXA Lending), NMLS ID 1660690</strong>. Actively licensed as a Mortgage Loan Originator in: California, Colorado, Georgia, Michigan, Mississippi and New Hampshire.
              </p>
              <p className="font-sans text-[10px] text-gold-300 tracking-wide uppercase font-semibold">
                Equal Housing Opportunity • Equal Housing Lender
              </p>
            </div>
          </div>
          <div className="flex gap-4 shrink-0">
            <span className="hover:text-white cursor-pointer">PRIVACY SYSTEM</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">TERMS OF COMPLIANCE</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">SECURE PORT DESK</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
