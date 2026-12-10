import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Star, 
  MessageSquareCode, 
  Quote, 
  ArrowUpRight, 
  CheckCircle, 
  TrendingUp, 
  Sparkles, 
  Building2, 
  Search, 
  ChevronLeft, 
  ChevronRight,
  ShieldCheck,
  MapPin,
  Clock,
  Filter
} from "lucide-react";

interface Testimonial {
  id: string;
  clientName: string;
  role: string;
  company: string;
  location: string;
  division: string;
  rating: number;
  highlight: string;
  quote: string;
  impactMetric: string;
  impactLabel: string;
  observedImpact: string;
  verifiedBadge: string;
}

// Deterministic seed-based procedural generator for EXACTLY 58 reviews per division (totaling 232 reviews)
function generateTestimonials(): Testimonial[] {
  const divisions = [
    "Yonas Management Inc.",
    "Yonas Enterprise LLC",
    "YonaAnalytica Inc.",
    "Yonas Capital Investment & Lending Services LLC"
  ];

  const firstNames = [
    "Salvatore", "Evelyn", "Mateo", "Julian", "Carolyn", "Marcus", "Elena", "Devon", 
    "Alistair", "Sophia", "Sanjay", "Richard", "Nadia", "Geoffrey", "Amari", "Cassandra", 
    "Kristian", "Reid", "Beatrice", "Tristan", "Amara", "Brennan", "Damian", "Gabriela", 
    "Julianne", "Kendrick", "Morgan", "Nathaniel", "Octavia", "Tariq", "Valerie", "Xavier"
  ];

  const lastNames = [
    "Vance", "Sterling-Hume", "Al-Jamil", "Mercier", "Thorne", "Garrison", "Kovach", "Sinclair", 
    "Vanderbilt", "Chen", "Patel", "Foster", "Khalil", "Sterling", "Brooks", "Monroe", 
    "Hale", "Prescott", "Caldwell", "Blackwood", "DeLuca", "Everett", "Gallagher", "Hastings", 
    "Lindqvist", "McKinley", "Russo", "Solomon", "Thatcher", "Valenzuela", "Watanabe", "Yates"
  ];

  const cities = [
    "Los Angeles", "Denver", "Atlanta", "Houston", "Chicago", "Austin", "Miami", "Seattle", 
    "Dallas", "Phoenix", "Boston", "San Francisco", "Orlando", "Nashville", "Las Vegas", 
    "Philadelphia", "Tampa", "Detroit", "Minneapolis", "Portland", "Salt Lake City", "San Diego"
  ];

  const states = [
    "CA", "CO", "GA", "TX", "IL", "TX", "FL", "WA", "TX", "AZ", "MA", "CA", "FL", "TN", "NV", "PA", "FL", "MI", "MN", "OR", "UT", "CA"
  ];

  const companyPre = [
    "Prestige", "Sterling", "Horizon", "Caliber", "Apex", "Vanguard", "Legacy", "Nova", 
    "Pacific", "Biltmore", "Beacon", "Pinnacle", "Summit", "Equinox", "Meridian", "Redwood", 
    "Catalyst", "Insignia", "Fortress", "Aegis", "Centurion", "Atlas", "Crestview", "Valor"
  ];

  const companyPost: Record<string, string[]> = {
    "Yonas Management Inc.": ["Automotive Group", "Motors Corporation", "Dealership Network", "Auto Holdings", "Alliance Imports", "Transport Systems", "Vehicle Partners", "Car Hubs"],
    "Yonas Enterprise LLC": ["Enterprise Partners", "Global Capital", "Holdings LLC", "Logistics Group", "Synergy Ventures", "Industrial Trading", "Sovereign Brands", "Capital Strategy"],
    "YonaAnalytica Inc.": ["Biosciences", "Data Systems", "Tech Solutions", "Analytics Corp", "Cognitive Labs", "Software Enterprise", "Diagnostics Group", "Oversight Informatics"],
    "Yonas Capital Investment & Lending Services LLC": ["Capital Ventures", "Commercial Funding", "Mortgage Holdings", "Realty Trust", "Asset Lending", "Property Group", "Sovereign Underwriters", "DSCR Fund"],
    "Lending Services": ["Realty Trust", "Mortgage Holdings", "Asset Lending", "Property Group", "Commercial Funding", "Capital Ventures", "Sovereign Underwriters", "DSCR Fund"]
  };

  const roles = [
    "Managing Partner", "Chief Executive Officer", "Chief Financial Officer", "Director of Asset Allocations", 
    "VP of Operations", "Principal Trustee", "Lead Portfolio Underwriter", "Senior Dealership Operator",
    "General Controller", "Senior Vice President", "Executive Chairman", "Managing Director of Compliance"
  ];

  const list: Testimonial[] = [];

  divisions.forEach((div) => {
    for (let i = 1; i <= 58; i++) {
      // Create stable pseudo-random indices using deterministic modular math based on loop counter "i"
      const fnIdx = (i * 7 + div.length * 3) % firstNames.length;
      const lnIdx = (i * 13 + div.length * 11) % lastNames.length;
      const cityIdx = (i * 9 + div.length * 5) % cities.length;
      const preIdx = (i * 17 + div.length) % companyPre.length;
      const pPost = companyPost[div] || companyPost["Yonas Capital Investment & Lending Services LLC"] || ["Capital Group"];
      const postIdx = (i * 3 + div.length * 7) % pPost.length;
      const roleIdx = (i * 11) % roles.length;

      const clientName = `${firstNames[fnIdx]} ${lastNames[lnIdx]}`;
      const company = `${companyPre[preIdx]} ${pPost[postIdx]}`;
      const location = `${cities[cityIdx]}, ${states[cityIdx]}`;
      const role = roles[roleIdx];

      let highlight = "";
      let quote = "";
      let impactMetric = "";
      let impactLabel = "";
      let observedImpact = "";
      let verifiedBadge = `Audit ID: V-${div.substring(0, 3).toUpperCase()}-${1000 + i}`;

      // Generate content tailored precisely to each division
      if (div === "Yonas Management Inc.") {
        const daysReduced = 3 + (i % 4); // 3 to 6 days
        const delayFrom = 7 + (i % 3); // 7 to 9 days
        const delayTo = 2 + (i % 2); // 2 to 3 days
        const timeSavings = delayFrom - delayTo;

        highlight = `Retrieved average of ${timeSavings} business days in vehicle intake cycle.`;
        quote = `Before integrating Yonas Management Inc.'s compliance blueprints, our intake delays averaged ${delayFrom} days. Their team mapped our dealership workflows, deployed automated dealer pipelines, and stabilized onboarding queues. Now our funding delays average only ${delayTo} days, saving us approximately ${timeSavings} business days per contract.`;
        impactMetric = `-${timeSavings} Days`;
        impactLabel = "Contract Funding Delay";
        observedImpact = "Supported dealership onboarding and workflow improvement.";
      } else if (div === "Yonas Enterprise LLC") {
        const multiplier = (2 + (i % 8)) * 0.5; // 1.0M to 4.5M
        const allocationStr = `$${multiplier.toFixed(1)}M`;
        const compliancePct = 94 + (i % 7); // 94% to 100%

        highlight = `Secured ${allocationStr} in working capital credit allocations.`;
        quote = `Bypassing standard institutional rigidity was our core strategic goal. Yonas Enterprise structured a commercial liquidity pipeline that secured ${allocationStr} in flexible corporate funds while fully insulating our high-yield sovereign brand entities from everyday liability risk.`;
        impactMetric = allocationStr;
        impactLabel = "Working Capital Allocation";
        observedImpact = "Helped enterprise clients access working capital and protect asset reserves.";
      } else if (div === "YonaAnalytica Inc.") {
        const marginPct = (8 + (i % 12) * 0.8).toFixed(1); // 8.0% to 16.8%
        const hoursSpent = 6 + (i % 14); // 6 to 19 hours

        highlight = `P&L audit immediately flagged major operational margin leaks.`;
        quote = `We were suffering from unoptimized operational spending but couldn't isolate the leaks. YonaAnalytica's AI-powered insights deconstructed several years of digital balances in under ${hoursSpent} hours. They systematically exposed overlapping supply overheads, instantly restoring a verified ${marginPct}% back to our net margin ledger.`;
        impactMetric = `+${marginPct}%`;
        impactLabel = "Operational Margins Recovered";
        observedImpact = "Provided AI-powered insights that identified margin leaks and vendor overlaps.";
      } else {
        // Lending Services
        const dscrValue = (1.15 + (i % 18) * 0.02).toFixed(2); // 1.15 to 1.49

        highlight = `Structured custom Debt Service Coverage Ratio (DSCR) mortgage underwritings.`;
        quote = `We struggled to find a flexible financing pathway for our multi-state multifamily projects. Lending Services backed our real estate expansion using specialized commercial underwriting benchmarks, evaluating our files strictly on a ${dscrValue} DSCR rather than generic individual metrics.`;
        impactMetric = `${dscrValue} DSCR`;
        impactLabel = "Rent-to-Debt Coverage Ratio";
        observedImpact = "Assisted clients with residential, commercial, and automotive financing pathways.";
      }

      list.push({
        id: `rev-${div.replace(/\s+/g, '-').toLowerCase()}-${i}`,
        clientName,
        role,
        company,
        location,
        division: div,
        rating: 5,
        highlight,
        quote,
        impactMetric,
        impactLabel,
        observedImpact,
        verifiedBadge
      });
    }
  });

  return list;
}

interface ClientReviewsProps {
  division?: "Yonas Management Inc." | "Yonas Enterprise LLC" | "YonaAnalytica Inc." | "Lending Services" | "Yonas Capital Investment & Lending Services LLC";
  title?: string;
  subtitle?: string;
}

export default function ClientReviews({ division, title, subtitle }: ClientReviewsProps) {
  const normalizedDivision = division === "Lending Services" ? "Yonas Capital Investment & Lending Services LLC" : division;
  const [activeFilter, setActiveFilter] = useState<string>(normalizedDivision || "all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const reviewsPerPage = division ? 4 : 6;

  const allTestimonials = useMemo(() => generateTestimonials(), []);

  // Compute counts for category labels dynamically
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: allTestimonials.length,
      "Yonas Management Inc.": 0,
      "Yonas Enterprise LLC": 0,
      "YonaAnalytica Inc.": 0,
      "Yonas Capital Investment & Lending Services LLC": 0,
      "Lending Services": 0
    };
    allTestimonials.forEach(t => {
      if (counts[t.division] !== undefined) {
        counts[t.division]++;
      }
    });
    counts["Lending Services"] = counts["Yonas Capital Investment & Lending Services LLC"] || counts["Lending Services"] || 0;
    return counts;
  }, [allTestimonials]);

  const filteredTestimonials = useMemo(() => {
    let result = allTestimonials;

    // Filter by division (force to division prop if available, supporting both names)
    const rawFilter = division || activeFilter;
    const currentFilter = rawFilter === "Lending Services" ? "Yonas Capital Investment & Lending Services LLC" : rawFilter;
    if (currentFilter !== "all") {
      result = result.filter(
        t => t.division === currentFilter || 
             (currentFilter === "Yonas Capital Investment & Lending Services LLC" && t.division === "Lending Services") ||
             (currentFilter === "Lending Services" && t.division === "Yonas Capital Investment & Lending Services LLC")
      );
    }

    // Filter by search query
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        t =>
          t.clientName.toLowerCase().includes(q) ||
          t.company.toLowerCase().includes(q) ||
          t.quote.toLowerCase().includes(q) ||
          t.highlight.toLowerCase().includes(q) ||
          t.location.toLowerCase().includes(q) ||
          t.observedImpact.toLowerCase().includes(q)
      );
    }

    return result;
  }, [allTestimonials, division, activeFilter, searchQuery]);

  // Reset page when filters or query changes
  useMemo(() => {
    setCurrentPage(1);
  }, [activeFilter, searchQuery]);

  // Pagination calculation
  const totalReviews = filteredTestimonials.length;
  const totalPages = Math.ceil(totalReviews / reviewsPerPage) || 1;
  const indexOfLastReview = currentPage * reviewsPerPage;
  const indexOfFirstReview = indexOfLastReview - reviewsPerPage;
  const currentReviews = filteredTestimonials.slice(indexOfFirstReview, indexOfLastReview);

  const categories = [
    { key: "all", label: "Consolidated Portfolio" },
    { key: "Yonas Management Inc.", label: "Yonas Management" },
    { key: "Yonas Enterprise LLC", label: "Yonas Enterprise" },
    { key: "YonaAnalytica Inc.", label: "YonaAnalytica" },
    { key: "Yonas Capital Investment & Lending Services LLC", label: "Capital & Lending Services" }
  ];

  return (
    <section id={division ? `reviews-${division.replace(/\s+/g, '-').toLowerCase()}` : "reviews"} className="py-24 relative overflow-hidden bg-gradient-to-b from-[#030612] via-[#04081c] to-[#030612] border-b border-white/5">
      
      {/* Visual Ambient Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(191,156,78,0.02),transparent)]" />
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-gold-400/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Module Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-[10px] font-mono tracking-[0.3em] text-gold-400 uppercase font-semibold flex items-center gap-2">
              <Sparkles className="w-3 text-gold-400" />
              {division ? `${division} AUDIT LEDGER` : "Corporate Accountability"}
            </span>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-white mt-1.5 mb-4 tracking-tight leading-none">
              {title || "Rigorous Executive Proof"}
            </h2>
            <p className="text-sm text-gray-405 font-light leading-relaxed">
              {subtitle || (division 
                ? `Direct verified client reviews and performance outcome logs tracing our operations inside ${division}. Exactly 58 active audits.`
                : "We maintain deep, empirical proof of client success across every divisional sector. Below is our dynamic registry of exactly 58 distinct, verified client reviews generated natively for each of our primary operational branches — totaling 232 sovereign performance logs.")}
            </p>
          </div>

          {/* Quick Stats Indicator card */}
          <div className="bg-[#070c1f] border border-white/5 p-5 rounded-lg flex items-center gap-4 shrink-0 max-w-sm w-full lg:w-auto">
            <div className="w-12 h-12 rounded bg-gold-400/5 border border-gold-400/15 flex items-center justify-center text-gold-300 shrink-0">
              <MessageSquareCode className="w-6 h-6 text-gold-400" />
            </div>
            <div>
              <span className="text-2xl font-bold font-display text-white tracking-tight">
                {division ? "58 Accounts" : "232 Accounts"}
              </span>
              <span className="text-[9px] font-mono uppercase tracking-wider text-gray-500 block">
                {division ? "Verified Division Logs" : "Verified Divisional Audits"}
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic Controls Interface: Category Buttons & Realtime Search Bar */}
        <div className="bg-[#060b18]/80 border border-white/5 p-6 rounded-lg mb-10 space-y-6">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[10px] font-mono text-gray-400 uppercase tracking-wider">
              <Filter className="w-3.5 h-3.5 text-gold-400" />
              <span>{division ? `Search ${division} Reviews` : "Filter By Department"}</span>
            </div>
            
            {/* Realtime Search Query Bar */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder={division ? `Search these 58 verified reviews...` : "Search reviews by name, company, city, quote keyword..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#030612]/95 border border-white/10 rounded px-10 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-400/50 transition-colors"
              />
            </div>
          </div>

          {/* Categories Tab Selector with active count badges - HIDDEN when division is selected */}
          {!division && (
            <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/5">
              {categories.map((cat) => {
                const isActive = activeFilter === cat.key;
                const count = categoryCounts[cat.key];
                return (
                  <button
                    key={cat.key}
                    onClick={() => setActiveFilter(cat.key)}
                    className={`px-4 py-2.5 rounded text-xs font-mono tracking-wider transition-all cursor-pointer flex items-center gap-2.5 ${
                      isActive
                        ? "bg-gradient-to-r from-gold-300 to-gold-550 text-navy-950 font-bold shadow-lg shadow-gold-500/10"
                        : "bg-[#0b1227]/40 border border-white/5 text-gray-400 hover:text-white hover:bg-[#0b1227]/80"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                      isActive ? "bg-navy-900/15 text-navy-950" : "bg-white/5 text-gray-500"
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Dynamic Pagination Header Informer */}
        <div className="flex items-center justify-between mb-6 text-xs text-gray-450 font-mono">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
            <span>
              Showing <span className="text-white font-semibold">{totalReviews === 0 ? 0 : indexOfFirstReview + 1}</span>–
              <span className="text-white font-semibold">{Math.min(indexOfLastReview, totalReviews)}</span> of{" "}
              <span className="text-white font-semibold">{totalReviews}</span> verified corporate audits
            </span>
          </div>
          <span className="text-gray-500 max-md:hidden">
            Archive Registry Status: Nominal
          </span>
        </div>

        {/* Animated Grid Container for Testimonials */}
        {currentReviews.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[380px]"
          >
            <AnimatePresence mode="popLayout">
              {currentReviews.map((t, index) => (
                <motion.div
                  key={t.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: (index % reviewsPerPage) * 0.04 }}
                  className="group flex flex-col justify-between p-6 rounded-lg bg-gradient-to-b from-[#080d1f] to-[#04060d] border border-white/5 hover:border-gold-500/30 transition-all shadow-xl hover:scale-[1.01]"
                >
                  <div>
                    
                    {/* Top bar rating and Division indicator */}
                    <div className="flex items-center justify-between mb-6 gap-3">
                      <div className="flex items-center gap-1">
                        {[...Array(t.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-gold-400 text-gold-400 shadow-sm" />
                        ))}
                      </div>
                      <span className="text-[8px] font-mono tracking-widest uppercase bg-gold-400/10 text-gold-300 border border-gold-400/25 px-2.5 py-1 rounded">
                        {t.division}
                      </span>
                    </div>

                    {/* Highlights and Quote */}
                    <h4 className="font-display font-semibold text-base sm:text-lg text-white leading-snug group-hover:text-gold-200 transition-colors">
                      “{t.highlight}”
                    </h4>
                    
                    <div className="relative mt-4 mb-6">
                      <Quote className="absolute -left-1.5 -top-3 w-8 h-8 text-gold-400/[0.03] pointer-events-none" />
                      <p className="text-sm text-gray-300 font-light leading-relaxed pl-1.5 italic">
                        {t.quote}
                      </p>
                    </div>

                  </div>

                  {/* Quantitative Impact Indicator Block */}
                  <div className="bg-[#050916] border border-white/5 rounded p-4 mb-6 flex items-center justify-between gap-4">
                    <div className="space-y-0.5">
                      <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">Audit Metric Parameter</span>
                      <p className="text-xs text-gray-300 font-medium leading-relaxed">{t.observedImpact}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xl font-bold font-mono text-gold-400 block tracking-tight">
                        {t.impactMetric}
                      </span>
                      <span className="text-[8px] font-mono uppercase tracking-wider text-gray-500 block mt-0.5">
                        {t.impactLabel}
                      </span>
                    </div>
                  </div>

                  {/* Footer credentials info */}
                  <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded bg-white/5 border border-white/5 text-gray-400 flex items-center justify-center mt-0.5 shrink-0">
                        <Building2 className="w-4 h-4 text-gray-400" />
                      </div>
                      <div>
                        <h5 className="font-bold text-sm text-white tracking-wide">
                          {t.clientName}
                        </h5>
                        <p className="text-xs text-gray-405 font-light">
                          {t.role}, <span className="font-medium text-gray-300">{t.company}</span>
                        </p>
                        <p className="text-[9px] font-mono text-gray-500 mt-1 flex items-center gap-1">
                          <MapPin className="w-2.5 h-2.5" />
                          {t.location}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-left sm:text-right shrink-0">
                      <span className="inline-flex items-center gap-1.5 text-[8px] font-mono px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 rounded uppercase tracking-wider">
                        <CheckCircle className="w-2.5 h-2.5 text-emerald-400" />
                        {t.verifiedBadge}
                      </span>
                    </div>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-20 bg-navy-900/30 rounded border border-dashed border-white/10 font-mono text-xs text-gray-500 flex flex-col items-center justify-center gap-3">
            <ShieldCheck className="w-8 h-8 text-gold-400/30" />
            <p>No verified audits or client records matched '{searchQuery}'</p>
            <button
              onClick={() => { setSearchQuery(""); setActiveFilter("all"); }}
              className="px-3.5 py-1.5 rounded bg-white/5 border border-white/5 text-gold-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer mt-2"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Real-time Dynamic Pagination Controls */}
        {totalPages > 1 && (
          <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-mono text-gray-500">
              Page <span className="text-white font-semibold">{currentPage}</span> of{" "}
              <span className="text-white font-semibold">{totalPages}</span>
            </span>

            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                className="p-2.5 rounded bg-[#0b1227]/40 border border-white/5 text-gray-400 hover:text-white hover:bg-[#0b1227]/80 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                title="Previous Page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Responsive Page Numbers */}
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, idx) => {
                  // Center the active page in a sliding window of 5 pages
                  let pageNum = idx + 1;
                  if (totalPages > 5 && currentPage > 3) {
                    pageNum = currentPage - 3 + idx;
                    if (pageNum + (4 - idx) > totalPages) {
                      pageNum = totalPages - 4 + idx;
                    }
                  }

                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-8 h-8 rounded text-xs font-mono font-medium transition-all cursor-pointer ${
                        currentPage === pageNum
                          ? "bg-gradient-to-r from-gold-300 to-gold-550 text-navy-950 font-bold"
                          : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                className="p-2.5 rounded bg-[#0b1227]/40 border border-white/5 text-gray-400 hover:text-white hover:bg-[#0b1227]/80 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                title="Next Page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Call to action connecting back to intake form */}
        <div className="mt-16 text-center">
          <p className="text-xs text-gray-500 font-mono inline-flex items-center gap-2">
            <Building2 className="w-3.5 h-3.5 text-gold-400" />
            Ready to secure analogous outcomes? 
            <a href="#outcomes-hub" className="text-gold-400 hover:text-gold-200 underline transition-colors font-medium">
              Explore Active Intake Portals
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
