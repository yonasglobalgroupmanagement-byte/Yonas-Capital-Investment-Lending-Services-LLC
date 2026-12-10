import { useState, useEffect } from "react";
import { Building2, Menu, X, ArrowUpRight, ShieldCheck } from "lucide-react";
import GlobalMarketTime from "./GlobalMarketTime";

interface NavbarProps {
  onContactClick: () => void;
  onExploreClick: () => void;
  onReplayIntro?: () => void;
}

export default function Navbar({ onContactClick, onExploreClick, onReplayIntro }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Overview", href: "#hero" },
    { label: "Structure", href: "#structure" },
    { label: "Operations", href: "#management-operations" },
    { label: "Enterprise", href: "#enterprise-operations" },
    { label: "Services", href: "#services" },
    { label: "Why Yonas", href: "#why-yonas" },
    { label: "YonaAnalytica", href: "#analytica" },
    { label: "Global Network", href: "#markets" },
  ];

  return (
    <header
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 flex flex-col ${
        scrolled
          ? "bg-navy-950/95 backdrop-blur-md border-b border-white/5"
          : "bg-navy-950/10 backdrop-blur-xs"
      }`}
    >
      {/* Real-time Global clocks above main navbar */}
      <GlobalMarketTime />

      <div className={`max-w-7xl w-full mx-auto px-6 flex items-center justify-between transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}>
        {/* Monogram Corporate Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex items-center justify-center rounded bg-navy-900 border border-gold-400/30 overflow-hidden shadow-lg shadow-black/40 group-hover:border-gold-300 transition-all">
            <img
              src="/yonas_logo.png"
              alt="Yonas Global Group"
              className="w-full h-full object-cover scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-navy-950" />
          </div>
          <div className="flex flex-col">
            <span 
              onClick={(e) => {
                if (onReplayIntro) {
                  e.preventDefault();
                  e.stopPropagation();
                  onReplayIntro();
                }
              }}
              className="font-display font-bold text-base text-white tracking-widest group-hover:text-gold-300 hover:drop-shadow-[0_0_15px_rgba(212,175,55,0.7)] transition-all uppercase cursor-pointer flex items-center gap-1.5"
              title="Click to launch YONAS GLOBAL GROUP LLC interactive intro"
            >
              YONAS GLOBAL GROUP LLC
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse opacity-75 group-hover:opacity-100" />
            </span>
            <span className="text-[9px] font-mono text-gold-400 tracking-[0.25em] -mt-1 font-semibold">
              PARENT HOLDING COMPANY
            </span>
          </div>
        </a>

        {/* Desktop Anchor Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs font-medium text-gray-400 hover:text-white transition-colors tracking-wider uppercase relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-gradient-to-r from-gold-400 to-electric-blue transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Control Cluster CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onExploreClick}
            className="text-xs font-semibold text-gray-300 hover:text-white px-3.5 py-2 hover:bg-white/5 rounded transition-all border border-transparent hover:border-white/10"
          >
            Explore Divisions
          </button>
          
          <button
            onClick={onContactClick}
            className="text-xs font-bold text-navy-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-550 hover:from-gold-200 hover:to-gold-400 px-5 py-2.5 rounded shadow-md shadow-black/30 active:translate-y-0.5 transition-all flex items-center gap-1.5"
          >
            Consulting Portal
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-gray-300 hover:text-white focus:outline-none p-2"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer (Responsive Overlay) */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-navy-950/95 border-b border-white/5 backdrop-blur-xl transition-all duration-300 ease-in-out">
          <div className="px-6 py-6 flex flex-col gap-5">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-semibold text-gray-300 hover:text-white tracking-widest uppercase transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="h-[1px] bg-white/5 my-2" />
            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onExploreClick();
                }}
                className="w-full text-center py-2.5 rounded text-sm font-semibold text-gray-300 border border-white/10 hover:bg-white/5 transition-colors"
              >
                Explore Subsidiaries
              </button>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onContactClick();
                }}
                className="w-full text-center py-2.5 rounded text-sm font-bold text-navy-950 bg-gradient-to-r from-gold-300 to-gold-500 hover:from-gold-200 hover:to-gold-400 transition-all flex items-center justify-center gap-2"
              >
                Consulting Portal
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
